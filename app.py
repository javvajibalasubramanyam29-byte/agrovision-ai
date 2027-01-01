import io
import json
import os
import time
import zipfile
import threading
from collections import defaultdict, deque
from pathlib import Path

import numpy as np
from PIL import Image, UnidentifiedImageError
from fastapi import FastAPI, File, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from starlette.responses import JSONResponse

try:
    from ai_edge_litert.interpreter import Interpreter
except ImportError:
    from tflite_runtime.interpreter import Interpreter


# -------------------- SETTINGS --------------------
BASE_DIR = Path(__file__).resolve().parent
MODEL_ZIP = BASE_DIR / "agrovision_tomato_tflite.zip"
MODEL_DIR = Path("/tmp/agrovision_model")
MODEL_FILE = MODEL_DIR / "tomato_model.tflite"
CLASS_FILE = MODEL_DIR / "class_names.json"

MAX_UPLOAD_BYTES = 5 * 1024 * 1024       # 5 MB per image
MAX_REQUEST_BYTES = 6 * 1024 * 1024      # multipart request overhead included
RATE_LIMIT_REQUESTS = 10                 # requests per client
RATE_LIMIT_WINDOW = 60                   # seconds
ALLOWED_ORIGINS = [
    "https://agrovision-ai-balu.vercel.app",
    "https://agrovision-ai-tau-eight.vercel.app",
]

Image.MAX_IMAGE_PIXELS = 20_000_000


# -------------------- APP --------------------
app = FastAPI(
    title="AgroVision AI API",
    version="1.1.0",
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


# -------------------- SIMPLE PER-PROCESS RATE LIMIT --------------------
_requests = defaultdict(deque)
_rate_lock = threading.Lock()


def check_rate_limit(client_key: str) -> None:
    now = time.monotonic()
    with _rate_lock:
        bucket = _requests[client_key]
        while bucket and now - bucket[0] > RATE_LIMIT_WINDOW:
            bucket.popleft()
        if len(bucket) >= RATE_LIMIT_REQUESTS:
            raise HTTPException(
                status_code=429,
                detail="Too many requests. Please wait one minute and try again.",
            )
        bucket.append(now)


# -------------------- LOAD MODEL SAFELY --------------------
def load_model_files() -> None:
    if not MODEL_ZIP.is_file():
        raise RuntimeError(
            f"Model archive not found: {MODEL_ZIP.name}. "
            "Keep agrovision_tomato_tflite.zip beside app.py."
        )

    MODEL_DIR.mkdir(parents=True, exist_ok=True)

    # Read only the two expected files. This avoids extracting arbitrary ZIP paths.
    try:
        with zipfile.ZipFile(MODEL_ZIP, "r") as archive:
            required = ("tomato_model.tflite", "class_names.json")
            for filename in required:
                matches = [n for n in archive.namelist() if Path(n).name == filename]
                if not matches:
                    raise RuntimeError(f"{filename} is missing from the model ZIP.")
                data = archive.read(matches[0])
                target = MODEL_FILE if filename.endswith(".tflite") else CLASS_FILE
                target.write_bytes(data)
    except zipfile.BadZipFile as exc:
        raise RuntimeError("The Tomato model ZIP file is invalid.") from exc

    if not MODEL_FILE.is_file() or MODEL_FILE.stat().st_size == 0:
        raise RuntimeError("Tomato TFLite model file is missing or empty.")

    with CLASS_FILE.open("r", encoding="utf-8") as f:
        names = json.load(f)

    if isinstance(names, dict):
        try:
            names = [names[str(i)] if str(i) in names else names[i] for i in range(len(names))]
        except Exception:
            names = list(names.values())

    if not isinstance(names, list) or not names:
        raise RuntimeError("class_names.json must contain a non-empty list or index mapping.")

    global class_names, interpreter, input_details, output_details
    class_names = [str(x) for x in names]
    interpreter = Interpreter(model_path=str(MODEL_FILE))
    interpreter.allocate_tensors()
    input_details = interpreter.get_input_details()
    output_details = interpreter.get_output_details()

    if not input_details or not output_details:
        raise RuntimeError("The TFLite model has no usable input or output tensors.")


class_names = []
interpreter = None
input_details = None
output_details = None
model_lock = threading.Lock()

try:
    load_model_files()
except Exception as exc:
    # Keep the service alive so /health can report an unavailable model clearly.
    print(f"MODEL LOAD ERROR: {type(exc).__name__}: {exc}")


# -------------------- ROUTES --------------------
@app.get("/")
def root():
    return {"message": "AgroVision AI API is running"}


@app.get("/health")
def health():
    ready = interpreter is not None
    return {
        "status": "ok" if ready else "degraded",
        "model": "tomato_tflite" if ready else None,
    }


@app.post("/predict")
async def predict(request: Request, file: UploadFile = File(...)):
    if interpreter is None:
        raise HTTPException(
            status_code=503,
            detail="Tomato AI model is temporarily unavailable.",
        )

    client_ip = request.client.host if request.client else "unknown"
    check_rate_limit(client_ip)

    content_length = request.headers.get("content-length")
    if content_length:
        try:
            if int(content_length) > MAX_REQUEST_BYTES:
                raise HTTPException(status_code=413, detail="Upload is too large. Maximum image size is 5 MB.")
        except ValueError:
            raise HTTPException(status_code=400, detail="Invalid request size header.")

    if file.content_type not in {"image/jpeg", "image/png", "image/webp"}:
        raise HTTPException(status_code=415, detail="Upload a JPG, PNG or WEBP image.")

    try:
        raw = await file.read(MAX_UPLOAD_BYTES + 1)
        if len(raw) > MAX_UPLOAD_BYTES:
            raise HTTPException(status_code=413, detail="Image is too large. Maximum size is 5 MB.")
        if not raw:
            raise HTTPException(status_code=400, detail="The uploaded image is empty.")

        # Verify actual file contents; do not trust the filename or MIME type alone.
        try:
            with Image.open(io.BytesIO(raw)) as check_image:
                if check_image.format not in {"JPEG", "PNG", "WEBP"}:
                    raise HTTPException(status_code=415, detail="Only JPG, PNG and WEBP images are supported.")
                check_image.verify()

            with Image.open(io.BytesIO(raw)) as source:
                image = source.convert("RGB")
        except (UnidentifiedImageError, OSError, Image.DecompressionBombError, Image.DecompressionBombWarning):
            raise HTTPException(status_code=400, detail="The uploaded file is not a valid supported image.")

        height = int(input_details[0]["shape"][1])
        width = int(input_details[0]["shape"][2])
        image = image.resize((width, height))
        input_array = np.asarray(image, dtype=np.float32) / 255.0
        input_array = np.expand_dims(input_array, axis=0)

        # Handle float and quantized TFLite input tensors.
        input_dtype = input_details[0]["dtype"]
        if input_dtype in (np.uint8, np.int8):
            scale, zero_point = input_details[0].get("quantization", (0.0, 0))
            if scale and scale > 0:
                input_array = np.round(input_array / scale + zero_point)
            input_array = np.clip(
                input_array,
                np.iinfo(input_dtype).min,
                np.iinfo(input_dtype).max,
            ).astype(input_dtype)
        else:
            input_array = input_array.astype(input_dtype)

        with model_lock:
            interpreter.set_tensor(input_details[0]["index"], input_array)
            interpreter.invoke()
            predictions = interpreter.get_tensor(output_details[0]["index"])[0]

        # Dequantize output when required.
        if output_details[0]["dtype"] in (np.uint8, np.int8):
            scale, zero_point = output_details[0].get("quantization", (0.0, 0))
            if scale and scale > 0:
                predictions = (predictions.astype(np.float32) - zero_point) * scale

        predictions = np.asarray(predictions, dtype=np.float64).reshape(-1)
        if not np.all(np.isfinite(predictions)):
            raise HTTPException(status_code=500, detail="The model returned an invalid prediction.")

        # Convert logits to probabilities if the model output is not already normalized.
        predictions = np.maximum(predictions, 0)
        total = float(predictions.sum())
        if total <= 0:
            raise HTTPException(status_code=500, detail="The model could not produce a valid prediction.")
        probabilities = predictions / total

        if len(probabilities) != len(class_names):
            raise HTTPException(status_code=500, detail="Model classes do not match the class-name file.")

        top_indices = np.argsort(probabilities)[::-1][:3]
        best_index = int(top_indices[0])
        confidence = float(probabilities[best_index] * 100.0)

        top3 = [
            {
                "disease": class_names[int(index)],
                "confidence": round(float(probabilities[int(index)] * 100.0), 2),
            }
            for index in top_indices
        ]

        return {
            "crop": "Tomato",
            "prediction": class_names[best_index],
            "confidence": round(confidence, 2),
            "top3": top3,
            "note": (
                "Low confidence. Take another clear photo and verify the result."
                if confidence < 50
                else "AI prediction only. Confirm with an agricultural expert."
            ),
        }

    except HTTPException:
        raise
    except Exception as exc:
        # Log technical detail privately; do not return internals to the caller.
        print(f"PREDICTION ERROR: {type(exc).__name__}: {exc}")
        raise HTTPException(
            status_code=500,
            detail="Image analysis failed. Please try another clear image.",
        )
    finally:
        await file.close()
