# AgroVision AI

A bilingual (**English & Telugu**) agricultural AI web platform for mobile-friendly crop leaf disease screening, built with **React + Vite**, **FastAPI**, and **TensorFlow Lite**.

- **Live Website (Vercel):** https://agrovision-ai-balu.vercel.app/
- **Privacy Policy:** https://agrovision-ai-balu.vercel.app/privacy
- **Backend API (Render):** https://agrovision-ai-m19w.onrender.com (`version: 1.4.0`)
- **API Documentation:** https://agrovision-ai-m19w.onrender.com/docs

## Supported Crops

| Crop | Status | Model | Classes |
|---|---|---|---:|
| **Tomato** | Available | MobileNetV2 TFLite (`agrovision_tomato_tflite.zip`) | 10 |
| **Chilli** | Available | MobileNetV2 dynamic INT8 TFLite (`models/agrovision_chilli_tflite.zip`) | 6 |
| **Rice** | Available | MobileNetV3-Large dynamic INT8 TFLite (`models/agrovision_rice_tflite.zip`) | 8 |
| **Groundnut** | Coming Soon | Not yet trained or deployed | — |
| **Cotton** | Coming Soon | Not yet trained or deployed | — |

Groundnut and Cotton return HTTP `503` on `/predict` and never fall back to another crop's model.

## Key Features

- **Dedicated per-crop TFLite inference** using raw `0–255` RGB `224×224` input (normalization is embedded inside each model).
- **Android-compatible uploads:** JPG (`image/jpeg` and `image/jpg`), PNG, and WEBP up to **5 MB**, with Pillow format verification and EXIF rotation correction (`ImageOps.exif_transpose`).
- **Transparent Top-3 output:** Shows top-3 class probabilities and honest warnings when confidence is below 50% or top predictions are within 15 points.
- **Disease Problems, Solutions & Treatment Guide:** Bilingual (English & Telugu) symptoms, causes, prevention, and reference guidance for all 24 classes.
- **Privacy-respecting architecture:** No user accounts, cookies, `localStorage`, or persistent image storage. Uploaded images are processed strictly in memory. See the bilingual [Privacy Policy](https://agrovision-ai-balu.vercel.app/privacy).
- **Security & rate limiting:** HTTP security headers (`vercel.json` + FastAPI middleware), bounded expiring SHA-256-keyed rate limiter, and pinned backend dependencies. See [SECURITY.md](SECURITY.md).

## Backend Configuration (Environment Variables)

All rate-limiting variables are optional and fall back to safe defaults:

| Variable | Default | Purpose |
|---|---:|---|
| `RATE_LIMIT_REQUESTS` | `10` | Maximum `/predict` requests per client per window |
| `RATE_LIMIT_WINDOW` | `60` | Rolling window duration in seconds |
| `RATE_LIMIT_MAX_CLIENTS` | `10000` | Maximum in-memory client buckets before LRU eviction |
| `TRUSTED_PROXY_HOPS` | `0` | Number of trusted reverse proxies appending `X-Forwarded-For` (`0` ignores `X-Forwarded-For`) |

## Run Locally

### Frontend
```bash
npm install
npm run dev
```

### Backend
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload
```

## Datasets & Attribution

Trained `.tflite` model weights are included for deployment; raw training images are not redistributed. See [DATASETS_AND_ATTRIBUTION.md](DATASETS_AND_ATTRIBUTION.md) for dataset DOIs and licence verification status.

## Disclaimer

Predictions are automated **AI screening outputs only**, not guaranteed agricultural diagnoses or treatment prescriptions. Always confirm suspected crop diseases with a qualified agricultural officer or KVK before applying pesticides or fungicides.
