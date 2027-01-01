
import os,json,zipfile
import numpy as np
from PIL import Image
from io import BytesIO
from fastapi import FastAPI,UploadFile,File,HTTPException
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf

app=FastAPI(title="AgroVision AI API")
app.add_middleware(CORSMiddleware,allow_origins=["*"],allow_methods=["*"],allow_headers=["*"])
ZIP_PATH="agrovision_tomato_model.zip"
MODEL_DIR="/tmp/agrovision_model"
os.makedirs(MODEL_DIR,exist_ok=True)
with zipfile.ZipFile(ZIP_PATH,"r") as z:
    z.extractall(MODEL_DIR)
model=tf.keras.models.load_model(os.path.join(MODEL_DIR,"best_tomato_model.keras"))
with open(os.path.join(MODEL_DIR,"class_names.json"),"r") as f:
    data=json.load(f)
class_names=[data[str(i)] for i in range(len(data))]

@app.get("/")
def home():
    return {"message":"AgroVision AI API is running"}

@app.get("/health")
def health():
    return {"status":"ok","model":"tomato"}

@app.post("/predict")
async def predict(file:UploadFile=File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400,detail="Please upload an image")
    try:
        image=Image.open(BytesIO(await file.read())).convert("RGB").resize((224,224))
        array=np.array(image,dtype=np.float32)
        predictions=model.predict(np.expand_dims(array,axis=0),verbose=0)[0]
        indexes=np.argsort(predictions)[::-1][:3]
        return {
            "crop":"Tomato",
            "prediction":class_names[int(indexes[0])],
            "confidence":round(float(predictions[indexes[0]])*100,2),
            "top3":[{"disease":class_names[int(i)],"confidence":round(float(predictions[i])*100,2)} for i in indexes],
            "note":"AI prediction only. Confirm with an agricultural expert."
        }
    except Exception as e:
        raise HTTPException(status_code=500,detail=str(e))
        
