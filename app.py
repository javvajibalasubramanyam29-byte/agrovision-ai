import os
import json
import zipfile
import numpy as np
from PIL import Image
from io import BytesIO
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from ai_edge_litert.interpreter import Interpreter

app = FastAPI(title="AgroVision AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

ZIP_PATH = "agrovision_tomato_tflite.zip"
MODEL_DIR = "/tmp/agrovision_model"

os.makedirs(MODEL_DIR, exist_ok=True)

with zipfile.ZipFile(ZIP_PATH, "r") as z:
    z.extractall(MODEL_DIR)

MODEL_PATH = os.path.join(MODEL_DIR, "tomato_model.tflite")

with open(os.path.join(MODEL_DIR, "class_names.json"), "r") as f:
    data = json.load(f)

class_names = [data[str(i)] for i in range(len(data))]

interpreter = Interpreter(model_path=MODEL_PATH)
interpreter.allocate_tensors()

input_details = interpreter.get_input_details()
output_details = interpreter.get_output_details()

@app.get("/")
def home():
    return {"message": "AgroVision AI API is running"}

@app.get("/health")
def health():
    return {"status": "ok", "model": "tomato_tflite"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Please upload an image")

    try:
        image = Image.open(BytesIO(await file.read())).convert("RGB").resize((224, 224))
        array = np.array(image, dtype=np.float32)
        array = np.expand_dims(array, axis=0)

        interpreter.set_tensor(input_details[0]["index"], array)
        interpreter.invoke()

        predictions = interpreter.get_tensor(output_details[0]["index"])[0]
        indexes = np.argsort(predictions)[::-1][:3]

        return {
            "crop": "Tomato",
            "prediction": class_names[int(indexes[0])],
            "confidence": round(float(predictions[indexes[0]]) * 100, 2),
            "top3": [
                {
                    "disease": class_names[int(i)],
                    "confidence": round(float(predictions[i]) * 100, 2)
                }
                for i in indexes
            ],
            "note": "AI prediction only. Confirm with an agricultural expert."
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
