import hashlib
import io
import ipaddress
import json
import os
import threading
import time
import zipfile
from collections import OrderedDict, deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps, UnidentifiedImageError
from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware

try:
    from ai_edge_litert.interpreter import Interpreter
except ImportError:
    from tflite_runtime.interpreter import Interpreter


def _int_env(name, default, minimum=1):
    raw = os.getenv(name)
    if raw is None or raw.strip() == "":
        return default
    try:
        value = int(raw)
        return value if value >= minimum else default
    except ValueError:
        return default


BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = Path("/tmp/agrovision_model")
API_VERSION = "1.4.0"

MODEL_REGISTRY = {
    "tomato": {
        "display_name": "Tomato",
        "zip_path": BASE_DIR / "agrovision_tomato_tflite.zip",
        "model_filename": "tomato_model.tflite",
        "class_filename": "class_names.json",
        "status": "ready",
    },
    "chilli": {
        "display_name": "Chilli",
        "zip_path": BASE_DIR / "models" / "agrovision_chilli_tflite.zip",
        "model_filename": "chilli_model.tflite",
        "class_filename": "class_names.json",
        "status": "ready",
    },
    "rice": {
        "display_name": "Rice",
        "zip_path": BASE_DIR / "models" / "agrovision_rice_tflite.zip",
        "model_filename": "rice_model.tflite",
        "class_filename": "class_names.json",
        "status": "ready",
    },
    "groundnut": {"display_name": "Groundnut", "status": "coming_soon"},
    "cotton": {"display_name": "Cotton", "status": "coming_soon"},
}

MAX_UPLOAD_BYTES = 5 * 1024 * 1024
MAX_REQUEST_BYTES = 6 * 1024 * 1024

# Rate-limiting configuration (env-overridable for Render deployment):
# - RATE_LIMIT_REQUESTS: max /predict calls per client window (default 10)
# - RATE_LIMIT_WINDOW: rolling window length in seconds (default 60)
# - RATE_LIMIT_MAX_CLIENTS: hard cap on tracked client buckets (default 10000)
# - TRUSTED_PROXY_HOPS: number of trusted reverse proxies appending to
#   X-Forwarded-For. Defaults to 0 so arbitrary spoofed X-Forwarded-For
#   headers are never trusted unless explicitly configured.
RATE_LIMIT_REQUESTS = _int_env("RATE_LIMIT_REQUESTS", 10, minimum=1)
RATE_LIMIT_WINDOW = _int_env("RATE_LIMIT_WINDOW", 60, minimum=1)
RATE_LIMIT_MAX_CLIENTS = _int_env("RATE_LIMIT_MAX_CLIENTS", 10_000, minimum=100)
TRUSTED_PROXY_HOPS = _int_env("TRUSTED_PROXY_HOPS", 0, minimum=0)

# Both Vercel origins currently serve the identical production deployment
# (verified ETag match on 2027-01-02). Confirm ownership of the secondary
# alias in the Vercel dashboard before removing it.
ALLOWED_ORIGINS = [
    "https://agrovision-ai-balu.vercel.app",
    "https://agrovision-ai-tau-eight.vercel.app",
]

Image.MAX_IMAGE_PIXELS = 20_000_000

app = FastAPI(
    title="AgroVision AI API",
    version=API_VERSION,
    docs_url="/docs",
    redoc_url=None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "DENY")
    response.headers.setdefault(
        "Referrer-Policy", "strict-origin-when-cross-origin"
    )
    response.headers.setdefault(
        "Permissions-Policy", "camera=(), geolocation=(), microphone=()"
    )

    forwarded_proto = (
        request.headers.get("x-forwarded-proto", "")
        .split(",", 1)[0]
        .strip()
        .lower()
    )
    if request.url.scheme == "https" or forwarded_proto == "https":
        response.headers.setdefault(
            "Strict-Transport-Security",
            "max-age=31536000; includeSubDomains",
        )

    path = request.url.path
    if path in ("/docs", "/docs/oauth2-redirect", "/openapi.json"):
        # Keep Swagger UI functional while still blocking clickjacking.
        response.headers.setdefault(
            "Content-Security-Policy", "frame-ancestors 'none'"
        )
    else:
        response.headers.setdefault(
            "Content-Security-Policy",
            "default-src 'none'; frame-ancestors 'none'",
        )

    return response


_requests = OrderedDict()
_last_sweep = time.monotonic()
_rate_lock = threading.Lock()
loaded_models = {}


def get_client_key(request: Request) -> str:
    peer = request.client.host if request.client and request.client.host else "unknown"
    candidate = peer

    if TRUSTED_PROXY_HOPS > 0:
        xff = request.headers.get("x-forwarded-for", "")
        if xff:
            chain = [part.strip() for part in xff.split(",") if part.strip()]
            if len(chain) >= TRUSTED_PROXY_HOPS:
                proxy_entry = chain[-TRUSTED_PROXY_HOPS]
                try:
                    candidate = str(ipaddress.ip_address(proxy_entry))
                except ValueError:
                    candidate = peer

    # Hash client identifier in memory so raw IPs are neither stored in the
    # rate-limit table nor written to application logs.
    return hashlib.sha256(candidate.encode("utf-8")).hexdigest()[:24]


def _prune_expired_locked(now: float) -> None:
    stale_keys = []
    for key, bucket in _requests.items():
        while bucket and now - bucket[0] > RATE_LIMIT_WINDOW:
            bucket.popleft()
        if not bucket:
            stale_keys.append(key)
    for key in stale_keys:
        del _requests[key]


def check_rate_limit(client_key: str) -> None:
    global _last_sweep
    now = time.monotonic()

    with _rate_lock:
        if (
            now - _last_sweep >= RATE_LIMIT_WINDOW
            or len(_requests) >= RATE_LIMIT_MAX_CLIENTS
        ):
            _prune_expired_locked(now)
            _last_sweep = now

        bucket = _requests.get(client_key)
        if bucket is None:
            while len(_requests) >= RATE_LIMIT_MAX_CLIENTS:
                _requests.popitem(last=False)
            bucket = deque()
            _requests[client_key] = bucket
        else:
            _requests.move_to_end(client_key)

        while bucket and now - bucket[0] > RATE_LIMIT_WINDOW:
            bucket.popleft()

        if len(bucket) >= RATE_LIMIT_REQUESTS:
            retry_after = max(
                1, int(RATE_LIMIT_WINDOW - (now - bucket[0])) + 1
            )
            raise HTTPException(
                status_code=429,
                detail="Too many requests. Please wait one minute.",
                headers={"Retry-After": str(retry_after)},
            )

        bucket.append(now)


def load_crop_model(crop_key, config):
    zip_path = config["zip_path"]
    model_filename = config["model_filename"]
    class_filename = config["class_filename"]
    display_name = config["display_name"]

    if not zip_path.is_file():
        raise RuntimeError(f"{display_name} model ZIP not found.")

    crop_dir = MODEL_DIR / crop_key
    crop_dir.mkdir(parents=True, exist_ok=True)
    model_file = crop_dir / model_filename
    class_file = crop_dir / class_filename

    with zipfile.ZipFile(zip_path, "r") as archive:
        for filename, target in [
            (model_filename, model_file),
            (class_filename, class_file),
        ]:
            matches = [
                n for n in archive.namelist()
                if Path(n).name == filename
            ]

            if not matches:
                raise RuntimeError(filename + " missing from ZIP.")

            target.write_bytes(archive.read(matches[0]))

    with class_file.open("r", encoding="utf-8") as f:
        names = json.load(f)

    if isinstance(names, dict):
        names = [
            names.get(str(i), names.get(i))
            for i in range(len(names))
        ]

    if not isinstance(names, list) or not names:
        raise RuntimeError("Invalid class names.")

    crop_class_names = [str(x) for x in names]

    crop_interpreter = Interpreter(model_path=str(model_file))
    crop_interpreter.allocate_tensors()

    crop_input_details = crop_interpreter.get_input_details()
    crop_output_details = crop_interpreter.get_output_details()

    if not crop_input_details or not crop_output_details:
        raise RuntimeError("Invalid model tensors.")

    if len(crop_input_details[0]["shape"]) != 4:
        raise RuntimeError("Unexpected model input shape.")

    if len(crop_output_details[0]["shape"]) != 2:
        raise RuntimeError("Unexpected model output shape.")

    if crop_output_details[0]["shape"][-1] != len(crop_class_names):
        raise RuntimeError("Model classes mismatch.")

    return {
        "display_name": display_name,
        "interpreter": crop_interpreter,
        "input_details": crop_input_details,
        "output_details": crop_output_details,
        "class_names": crop_class_names,
        "lock": threading.Lock(),
    }


def load_all_models():
    loaded_models.clear()
    for crop_key, config in MODEL_REGISTRY.items():
        if config["status"] != "ready":
            continue
        try:
            loaded_models[crop_key] = load_crop_model(crop_key, config)
            print(f"AGROVISION MODEL LOADED SUCCESSFULLY: {crop_key}")
        except Exception as exc:
            print(
                f"MODEL LOAD ERROR ({crop_key}):",
                type(exc).__name__,
            )


load_all_models()


def get_crop_status(crop_key, config):
    if config["status"] != "ready":
        return config["status"]
    return "ready" if crop_key in loaded_models else "unavailable"


@app.get("/")
def root():
    return {
        "message": "AgroVision AI API is running",
        "version": API_VERSION
    }


@app.get("/health")
def health():
    configured_ready = [
        k for k, cfg in MODEL_REGISTRY.items()
        if cfg["status"] == "ready"
    ]
    available_crops = [k for k in configured_ready if k in loaded_models]
    all_ready = len(available_crops) == len(configured_ready) and bool(configured_ready)
    primary_model = (
        "tomato_tflite"
        if "tomato" in loaded_models
        else (f"{available_crops[0]}_tflite" if available_crops else None)
    )

    return {
        "status": "ok" if all_ready else "degraded",
        "model": primary_model,
        "version": API_VERSION,
        "available_crops": available_crops,
        "models": {
            k: get_crop_status(k, cfg)
            for k, cfg in MODEL_REGISTRY.items()
        },
    }


@app.get("/models")
def list_models():
    items = []
    for crop_key, cfg in MODEL_REGISTRY.items():
        entry = loaded_models.get(crop_key)
        item = {
            "crop": crop_key,
            "display_name": cfg["display_name"],
            "status": get_crop_status(crop_key, cfg),
        }
        if entry is not None:
            item["num_classes"] = len(entry["class_names"])
        items.append(item)

    return {
        "version": API_VERSION,
        "models": items,
    }


@app.post("/predict")
async def predict(
    request: Request,
    file: UploadFile = File(...),
    crop: str = Form("tomato"),
):

    client_key = get_client_key(request)
    check_rate_limit(client_key)

    crop_key = (crop or "").strip().lower()
    if not crop_key:
        crop_key = "tomato"

    config = MODEL_REGISTRY.get(crop_key)
    if config is None:
        supported = ", ".join(cfg["display_name"] for cfg in MODEL_REGISTRY.values())
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported crop. Supported crops: {supported}."
        )

    if config["status"] != "ready":
        raise HTTPException(
            status_code=503,
            detail=f"{config['display_name']} AI model is coming soon and is not available yet."
        )

    model_entry = loaded_models.get(crop_key)
    if model_entry is None:
        raise HTTPException(
            status_code=503,
            detail=f"{config['display_name']} model unavailable."
        )

    interpreter = model_entry["interpreter"]
    input_details = model_entry["input_details"]
    output_details = model_entry["output_details"]
    class_names = model_entry["class_names"]
    model_lock = model_entry["lock"]
    crop_display_name = model_entry["display_name"]

    content_length = request.headers.get("content-length")

    if content_length:
        try:
            if int(content_length) > MAX_REQUEST_BYTES:
                raise HTTPException(
                    status_code=413,
                    detail="Upload too large."
                )
        except ValueError:
            raise HTTPException(
                status_code=400,
                detail="Invalid request size."
            )

    content_type = (file.content_type or "").split(";", 1)[0].strip().lower()

    if content_type not in {
        "",
        "application/octet-stream",
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp"
    }:
        raise HTTPException(
            status_code=415,
            detail="Unsupported file type. Upload a JPG, PNG, or WEBP leaf photo (up to 5 MB)."
        )

    try:
        raw = await file.read(MAX_UPLOAD_BYTES + 1)

        if len(raw) > MAX_UPLOAD_BYTES:
            raise HTTPException(
                status_code=413,
                detail="Maximum image size is 5 MB."
            )

        if not raw:
            raise HTTPException(
                status_code=400,
                detail="Empty image."
            )

        try:
            with Image.open(io.BytesIO(raw)) as check_image:
                if check_image.format not in {"JPEG", "PNG", "WEBP"}:
                    raise HTTPException(
                        status_code=415,
                        detail="Unsupported image format."
                    )

                check_image.verify()

            with Image.open(io.BytesIO(raw)) as source:
                image = ImageOps.exif_transpose(source).convert("RGB")

        except (
            UnidentifiedImageError,
            OSError,
            Image.DecompressionBombError,
            Image.DecompressionBombWarning
        ):
            raise HTTPException(
                status_code=400,
                detail="Invalid image."
            )

        height = int(input_details[0]["shape"][1])
        width = int(input_details[0]["shape"][2])

        image = image.resize(
            (width, height),
            resample=Image.Resampling.BILINEAR,
        )

        # IMPORTANT:
        # The TFLite model already contains:
        # input / 127.5 - 1.0
        # Therefore send RAW pixel values (0-255).
        # Do NOT normalize the image again here.

        input_array = np.asarray(image, dtype=np.float32)
        input_array = np.expand_dims(input_array, axis=0)

        input_dtype = input_details[0]["dtype"]

        if input_dtype in (np.uint8, np.int8):
            scale, zero_point = input_details[0].get(
                "quantization",
                (0.0, 0)
            )

            if not scale:
                raise HTTPException(
                    status_code=500,
                    detail="Invalid input quantization."
                )

            input_array = np.round(input_array / scale + zero_point)

            input_array = np.clip(
                input_array,
                np.iinfo(input_dtype).min,
                np.iinfo(input_dtype).max
            ).astype(input_dtype)

        else:
            input_array = input_array.astype(input_dtype)

        with model_lock:
            interpreter.set_tensor(
                input_details[0]["index"],
                input_array
            )

            interpreter.invoke()

            predictions = interpreter.get_tensor(
                output_details[0]["index"]
            )[0]

        if output_details[0]["dtype"] in (np.uint8, np.int8):
            scale, zero_point = output_details[0].get(
                "quantization",
                (0.0, 0)
            )

            if scale:
                predictions = (
                    predictions.astype(np.float32) - zero_point
                ) * scale

        predictions = np.asarray(
            predictions,
            dtype=np.float64
        ).reshape(-1)

        if not np.all(np.isfinite(predictions)):
            raise HTTPException(
                status_code=500,
                detail="Invalid model output."
            )

        if len(predictions) != len(class_names):
            raise HTTPException(
                status_code=500,
                detail="Model classes mismatch."
            )

        # Model output already contains softmax probabilities.
        if (
            np.any(predictions < 0)
            or not np.isclose(predictions.sum(), 1.0, atol=0.01)
        ):
            raise HTTPException(
                status_code=500,
                detail="Unexpected model output."
            )

        top_indices = np.argsort(predictions)[::-1][:3]
        best_index = int(top_indices[0])

        confidence = float(predictions[best_index] * 100)

        top3 = [
            {
                "disease": class_names[int(i)],
                "confidence": round(
                    float(predictions[int(i)] * 100),
                    2
                )
            }
            for i in top_indices
        ]

        second_confidence = (
            float(predictions[int(top_indices[1])] * 100)
            if len(top_indices) > 1
            else 0.0
        )

        if confidence < 50:
            note = (
                "Low confidence. Image may be unclear or unsuitable. "
                f"Retake a clear, well-lit photo of one {crop_display_name.lower()} leaf and confirm with an agricultural expert."
            )
        elif confidence - second_confidence < 15:
            note = (
                "Top predictions are close. Retake a clear photo in natural light "
                "and confirm with an agricultural expert."
            )
        else:
            note = "AI prediction only. Confirm with an agricultural expert."

        return {
            "crop": crop_display_name,
            "prediction": class_names[best_index],
            "confidence": round(confidence, 2),
            "top3": top3,
            "note": note
        }

    except HTTPException:
        raise

    except Exception as exc:
        print(
            "PREDICTION ERROR:",
            type(exc).__name__,
        )

        raise HTTPException(
            status_code=500,
            detail="Image analysis failed."
        )

    finally:
        await file.close()
