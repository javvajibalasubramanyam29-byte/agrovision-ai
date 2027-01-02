# Security Policy

## Scope

This policy covers the public AgroVision AI web application and inference API:

- **Frontend:** `https://agrovision-ai-balu.vercel.app/`
- **Backend API:** `https://agrovision-ai-m19w.onrender.com`
- **Repository:** `https://github.com/javvajibalasubramanyam29-byte/agrovision-ai`

## Reporting a Vulnerability

Please **do not** post secrets, credentials, personal data, or unpatched exploit details in public GitHub issues.

- If **Private Vulnerability Reporting** is enabled on this repository under the **Security → Advisories** tab on GitHub, please use that private form to disclose security issues.
- Otherwise, open a minimal public issue asking the maintainer for a private reporting channel without disclosing exploit details.

## Security Design Summary

- Uploaded leaf images are read strictly in memory on the backend (`MAX_UPLOAD_BYTES = 5 MB`, `MAX_REQUEST_BYTES = 6 MB`, `Image.MAX_IMAGE_PIXELS = 20,000,000`), validated via Pillow content inspection (`JPEG`, `PNG`, `WEBP` only), and never saved to disk or a database.
- Client keys for in-memory rate limiting are SHA-256 hashed, automatically expired, and bounded in size (`RATE_LIMIT_MAX_CLIENTS`). Raw IP addresses are not logged by the application.
- Reverse-proxy `X-Forwarded-For` headers are ignored unless `TRUSTED_PROXY_HOPS` is explicitly configured above `0`.
- HTTP security headers are configured in `vercel.json` (frontend) and FastAPI middleware (backend).
- No user accounts, cookies, `localStorage`, or third-party ad trackers are used.

## Supported Versions

Security fixes are applied only to the latest commit on the `main` branch.
