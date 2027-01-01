import io
import json
import time
import zipfile
import threading
from collections import defaultdict, deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps, UnidentifiedImageError
from fastapi import FastAPI, File, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware

try:
    from ai_edge_litert.interpreter import Interpreter
except ImportError:
    from tflite_runtime.interpreter import Interpreter


BASE_DIR = Path(__file__).resolve().parent
MODEL_ZIP = BASE_DIR / "agrovision_tomato_tflite.zip"
MODEL_DIR = Path("/tmp/agrovision_model")
MODEL_FILE = MODEL_DIR / "tomato_model.tflite"
CLASS_FILE = MODEL_DIR / "class_names.json"

MAX_UPLOAD_BYTES = 5 * 1024 * 1024
MAX_REQUEST_BYTES = 6 * 1024 * 1024
RATE_LIMIT_REQUESTS = 10
RATE_LIMIT_WINDOW = 60

ALLOWED_ORIGINS = [
    "https://agrovision-ai-balu.vercel.app",
    "https://agrovision-ai-tau-eight.vercel.app",
]

Image.MAX_IMAGE_PIXELS = 20_000_000

app = FastAPI(
    title="AgroVision AI API",
    version="1.2.1",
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

_requests = defaultdict(deque)
_rate_lock = threading.Lock()
model_lock = threading.Lock()

class_names = []
interpreter = None
input_details = None
output_details = None


def check_rate_limit(client_key):
    now = time.monotonic()

    with _rate_lock:
        bucket = _requests[client_key]

        while bucket and now - bucket[0] > RATE_LIMIT_WINDOW:
            bucket.popleft()

        if len(bucket) >= RATE_LIMIT_REQUESTS:
            raise HTTPException(
                status_code=429,
                detail="Too many requests. Please wait one minute."
            )

        bucket.append(now)


def load_model_files():
    global class_names, interpreter, input_details, output_details

    if not MODEL_ZIP.is_file():
        raise RuntimeError("Tomato model ZIP not found.")

    MODEL_DIR.mkdir(parents=True, exist_ok=True)

    with zipfile.ZipFile(MODEL_ZIP, "r") as archive:
        for filename in ["tomato_model.tflite", "class_names.json"]:
            matches = [
                n for n in archive.namelist()
                if Path(n).name == filename
            ]

            if not matches:
                raise RuntimeError(filename + " missing from ZIP.")

            target = MODEL_FILE if filename.endswith(".tflite") else CLASS_FILE
            target.write_bytes(archive.read(matches[0]))

    with CLASS_FILE.open("r", encoding="utf-8") as f:
        names = json.load(f)

    if isinstance(names, dict):
        names = [
            names.get(str(i), names.get(i))
            for i in range(len(names))
        ]

    if not isinstance(names, list) or not names:
        raise RuntimeError("Invalid class names.")

    class_names = [str(x) for x in names]

    interpreter = Interpreter(model_path=str(MODEL_FILE))
    interpreter.allocate_tensors()

    input_details = interpreter.get_input_details()
    output_details = interpreter.get_output_details()

    if not input_details or not output_details:
        raise RuntimeError("Invalid model tensors.")

    if len(input_details[0]["shape"]) != 4:
        raise RuntimeError("Unexpected model input shape.")

    if len(output_details[0]["shape"]) != 2:
        raise RuntimeError("Unexpected model output shape.")

    if output_details[0]["shape"][-1] != len(class_names):
        raise RuntimeError("Model classes mismatch.")


try:
    load_model_files()
    print("AGROVISION MODEL LOADED SUCCESSFULLY")

except Exception as exc:
    print("MODEL LOAD ERROR:", type(exc).__name__, str(exc))


@app.get("/")
def root():
    return {
        "message": "AgroVision AI API is running",
        "version": "1.2.1"
    }


@app.get("/health")
def health():
    ready = interpreter is not None

    return {
        "status": "ok" if ready else "degraded",
        "model": "tomato_tflite" if ready else None,
        "version": "1.2.1"
    }


@app.post("/predict")
async def predict(request: Request, file: UploadFile = File(...)):

    if interpreter is None:
        raise HTTPException(
            status_code=503,
            detail="Tomato model unavailable."
        )

    client_ip = request.client.host if request.client else "unknown"
    check_rate_limit(client_ip)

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

        image = ImageOps.pad(
            image,
            (width, height),
            method=Image.Resampling.BILINEAR,
            color=(128, 128, 128),
            centering=(0.5, 0.5),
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
                "Retake a clear, well-lit photo of one tomato leaf and confirm with an agricultural expert."
            )
        elif confidence - second_confidence < 15:
            note = (
                "Top predictions are close. Retake a clear photo in natural light "
                "and confirm with an agricultural expert."
            )
        else:
            note = "AI prediction only. Confirm with an agricultural expert."

        return {
            "crop": "Tomato",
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
            str(exc)
        )

        raise HTTPException(
            status_code=500,
            detail="Image analysis failed."
        )

    finally:
        await file.close()
