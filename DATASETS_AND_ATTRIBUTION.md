# Datasets & Attribution

AgroVision AI distributes **trained TensorFlow Lite inference weights only** (`agrovision_tomato_tflite.zip`, `models/agrovision_chilli_tflite.zip`, and `models/agrovision_rice_tflite.zip`). **Raw original dataset images are not redistributed in this repository.**

> **Important distinction:** Model weight redistribution and raw dataset image redistribution do not always carry identical legal permissions. Even where attribution-based licences permit sharing trained derivatives with credit, **confirm the exact upstream licence page directly before redistributing raw dataset images or commercializing datasets.**

The table below reflects authoritative checks performed on **January 2, 2027**. Any licence not directly confirmed from an authoritative upstream page is marked **`UNVERIFIED`**.

| Crop | Classes | Dataset Identity | Source / DOI | Licence Verification Status |
|---|---:|---|---|---|
| **Tomato** | 10 | PlantVillage Tomato leaf disease subset (Hughes & Salathé / Mohanty et al., 2016) | `https://github.com/spMohanty/PlantVillage-Dataset` | **`UNVERIFIED` (conflicting across mirrors).** The original `spMohanty/PlantVillage-Dataset` GitHub repository has no `LICENSE` file. Downstream archives cite conflicting terms: Meta-Album / OpenML (referencing Mendeley `tywbtsjrjv`) list `CC0 1.0`, while `mohanty/PlantVillage` on Hugging Face is cited in third-party references as `CC BY-SA 3.0`. Confirm the authoritative licence terms before any raw image redistribution or commercial dataset use. |
| **Chilli** (primary cited) | 6 | *Chili Plant Leaf Disease and Growth Stage Dataset from Bangladesh* (Mendeley Data, Nirob et al., 2025) | `https://data.mendeley.com/datasets/w9mr3vf56s/1` (`DOI: 10.17632/w9mr3vf56s.1`) | **Verified `CC BY 4.0`** directly on the Mendeley Data dataset page. Attribution is required for reuse and derivatives. |
| **Chilli** (dual-DOI reference) | 6 | *Image Dataset on Chili Leaf Diseases in the Krishna River Basin of the Deccan Plateau, India* (Mendeley Data, `ymt8k9bjkn`) | `https://data.mendeley.com/datasets/ymt8k9bjkn` (`V1: 10.17632/ymt8k9bjkn.1`, `V2: 10.17632/ymt8k9bjkn.2`, `V3: 10.17632/ymt8k9bjkn.3`) | **Verified `CC BY 4.0` on V1 and V2** Mendeley Data pages. **V3 licence badge `UNVERIFIED` in indexed snippet** — confirm V3 directly on Mendeley if citing V3. Project `metrics.json` notes the local archive ZIP SHA-256 (`ccb3e216…6cd7c0f`) matches `w9mr3vf56s` v1; both DOIs are credited. |
| **Rice** | 8 | *RiceyLeafDisease: An Extensive Image Dataset of Diverse Rice Leaf Diseases from Different Regions of Bangladesh* (Hasan et al., 2023) | `https://data.mendeley.com/datasets/t46kkgh2yw/1` (`DOI: 10.17632/t46kkgh2yw.1`) | **`UNVERIFIED` from authoritative indexed metadata.** The licence badge did not appear in indexed Mendeley Data or NIAID Data Discovery snippets (local `metrics.json` records `CC BY 4.0`). The project owner must visually confirm the licence on `https://data.mendeley.com/datasets/t46kkgh2yw/1` before any raw dataset redistribution. |
| **Groundnut** | — | Coming Soon (no dataset or model integrated yet) | — | — |
| **Cotton** | — | Coming Soon (no dataset or model integrated yet) | — | — |

## Model Weights vs. Raw Datasets

- This repository stores compact `.tflite` inference models (plus legacy `agrovision_tomato_model.zip`) required to serve the AgroVision AI FastAPI backend.
- Training folders and raw downloaded dataset ZIPs are excluded from version control via `.gitignore` to respect upstream redistribution terms and keep the repository lightweight.
- For **CC BY 4.0** sources, appropriate credit is given above and in the application interface (`About` page and `src/data/agroData.js`). Changes made during training include stratified train/validation/test splitting, resizing to `224×224`, transfer learning (MobileNetV2 / MobileNetV3-Large), and TensorFlow Lite conversion (`dynamic_int8` quantization for Chilli and Rice).
- **Important:** Do not claim all datasets allow unrestricted commercial or raw-image redistribution without verifying the **`UNVERIFIED`** items above directly on their upstream pages.

## Software Licence Note

This repository currently does not include a separate `LICENSE` file for source code (`app.py`, `src/`). No repository licence has been added without explicit owner approval; until selected (for example, MIT or Apache-2.0), default copyright applies to original project code.
