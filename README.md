# AgroVision AI — first working frontend

A responsive React + Vite dashboard prototype for crop-health monitoring. It supports English/Telugu UI, five crop selections, image upload and preview, and dashboard/library/history navigation.

## Important status
This is **frontend version 1**. The AI model is not connected yet. The dashboard numbers and crop scan counts are demonstration data, not real farm records or model predictions. The Analyze button deliberately does not invent a diagnosis.

## Run locally
1. Install Node.js (18 or newer).
2. Open a terminal in this folder.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Next development steps
1. Add a FastAPI backend with an image upload endpoint.
2. Train and evaluate a crop disease classifier/segmentation model on properly labelled datasets.
3. Connect the frontend to the API and display model predictions, confidence and uncertainty.
4. Store users and scan history in PostgreSQL.
5. Add verified crop-specific Telugu/English guidance and deploy.

## Current crop selection
Tomato, Chilli, Rice, Groundnut, Cotton.
