# ML Service

FastAPI inference service for the fraud classification sklearn pipeline.

## Setup

1. Create a virtual environment and install dependencies:
   - `python -m venv .venv`
   - `.venv\Scripts\activate`
   - `pip install -r requirements.txt`
2. Ensure model artifact exists:
   - preferred: set `MODEL_PATH` to your `.pkl`/`.joblib`
   - fallback: service auto-searches `../*.pkl` and `../*.joblib`
3. Run:
   - `uvicorn app:app --host 127.0.0.1 --port 8000`

## Endpoints

- `GET /health`
- `POST /predict`
  - body: `{ "features": { ... } }`
  - response: `{ "prediction": { "label": "...", "label_index": 0, "confidence": 0.95 }, "meta": { ... } }`
