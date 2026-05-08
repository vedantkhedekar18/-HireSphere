import os
import pickle
import time
from pathlib import Path
from typing import Any, Dict, List

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

FEATURES = [
    {"name": "months_as_customer", "type": "number", "required": True},
    {"name": "age", "type": "number", "required": True},
    {"name": "policy_state", "type": "enum", "required": True, "options": ["OH", "IN", "IL", "NY", "PA", "SC", "VA", "WV", "NC", "MD"]},
    {"name": "policy_csl", "type": "enum", "required": True, "options": ["100/300", "250/500", "500/1000"]},
    {"name": "policy_deductable", "type": "enum", "required": True, "options": [500, 1000, 2000]},
    {"name": "policy_annual_premium", "type": "number", "required": True},
    {"name": "umbrella_limit", "type": "number", "required": True},
    {"name": "insured_sex", "type": "enum", "required": True, "options": ["MALE", "FEMALE"]},
    {"name": "insured_education_level", "type": "enum", "required": True, "options": ["High School", "College", "Associate", "Bachelor", "Masters", "MD", "PhD"]},
    {
        "name": "insured_occupation",
        "type": "enum",
        "required": True,
        "options": [
            "craft-repair",
            "machine-op-inspct",
            "sales",
            "armed-forces",
            "tech-support",
            "exec-managerial",
            "prof-specialty",
            "other-service",
            "transport-moving",
            "handlers-cleaners",
            "farming-fishing",
            "protective-serv",
            "priv-house-serv",
            "adm-clerical",
        ],
    },
    {
        "name": "insured_hobbies",
        "type": "enum",
        "required": True,
        "options": [
            "sleeping",
            "reading",
            "board-games",
            "bungie-jumping",
            "base-jumping",
            "polo",
            "hockey",
            "golf",
            "camping",
            "paintball",
            "skydiving",
            "surfing",
            "exercise",
            "hunting",
            "chess",
            "cross-fit",
            "kayaking",
            "movies",
            "dancing",
            "yachting",
        ],
    },
    {"name": "insured_relationship", "type": "enum", "required": True, "options": ["husband", "wife", "own-child", "other-relative", "unmarried", "not-in-family"]},
    {"name": "capital-gains", "type": "number", "required": True},
    {"name": "capital-loss", "type": "number", "required": True},
    {"name": "incident_type", "type": "enum", "required": True, "options": ["Single Vehicle Collision", "Multi-vehicle Collision", "Vehicle Theft", "Parked Car"]},
    {"name": "collision_type", "type": "enum", "required": False, "options": ["Front Collision", "Rear Collision", "Side Collision", "Unknown"]},
    {"name": "incident_severity", "type": "enum", "required": True, "options": ["Trivial Damage", "Minor Damage", "Major Damage", "Total Loss"]},
    {"name": "authorities_contacted", "type": "enum", "required": False, "options": ["Police", "Fire", "Ambulance", "Other", "Unknown"]},
    {"name": "incident_state", "type": "enum", "required": True, "options": ["OH", "IN", "IL", "NY", "PA", "SC", "VA", "WV", "NC", "MD"]},
    {"name": "incident_city", "type": "enum", "required": True, "options": ["Columbus", "Riverwood", "Arlington", "Springfield", "Hillsdale", "Northbend", "Meadowbrook"]},
    {"name": "incident_hour_of_the_day", "type": "number", "required": True},
    {"name": "number_of_vehicles_involved", "type": "enum", "required": True, "options": [1, 2, 3, 4]},
    {"name": "property_damage", "type": "enum", "required": False, "options": ["YES", "NO", "Unknown"]},
    {"name": "bodily_injuries", "type": "number", "required": True},
    {"name": "witnesses", "type": "number", "required": True},
    {"name": "police_report_available", "type": "enum", "required": False, "options": ["YES", "NO", "Unknown"]},
    {"name": "auto_make", "type": "enum", "required": True, "options": ["Saab", "Mercedes", "Dodge", "Chevrolet", "Ford", "Toyota", "Honda", "BMW", "Audi", "Nissan", "Subaru", "Volkswagen", "Jeep", "Accura", "Pontiac"]},
    {"name": "auto_year", "type": "number", "required": True},
]

TARGET_LABELS = ["not_fraud", "fraud"]
FEATURE_ORDER = [f["name"] for f in FEATURES]
FEATURE_MAP = {f["name"]: f for f in FEATURES}

# Create encoding mappings for categorical features
CATEGORY_ENCODINGS = {}
for feature_def in FEATURES:
    if feature_def["type"] == "enum":
        options = feature_def.get("options", [])
        # Create a mapping from category value to numeric index
        CATEGORY_ENCODINGS[feature_def["name"]] = {
            str(opt): idx for idx, opt in enumerate(options)
        }

app = FastAPI(title="Fraud Classifier Service")


class PredictRequest(BaseModel):
    features: Dict[str, Any]


def resolve_model_path() -> Path:
    env_path = os.getenv("MODEL_PATH")
    if env_path:
        return Path(env_path).expanduser().resolve()

    service_dir = Path(__file__).resolve().parent
    project_root = service_dir.parent
    candidates: List[Path] = []
    candidates.extend(project_root.glob("*.pkl"))
    candidates.extend(project_root.glob("*.joblib"))
    candidates.extend((service_dir / "model").glob("*.pkl"))
    candidates.extend((service_dir / "model").glob("*.joblib"))
    if candidates:
        return candidates[0].resolve()
    raise FileNotFoundError(
        "No model file found. Set MODEL_PATH or place a .pkl/.joblib in project root."
    )


def load_model(model_path: Path):
    try:
        return joblib.load(model_path)
    except Exception:
        with model_path.open("rb") as f:
            return pickle.load(f)


MODEL = None
MODEL_LOAD_ERROR = None
MODEL_PATH = None

try:
    MODEL_PATH = resolve_model_path()
    MODEL = load_model(MODEL_PATH)
except Exception as exc:
    MODEL_LOAD_ERROR = str(exc)


def normalize_features(features: Dict[str, Any]) -> Dict[str, Any]:
    normalized: Dict[str, Any] = {}
    for key, definition in FEATURE_MAP.items():
        value = features.get(key)
        if value is None or value == "":
            if definition["required"]:
                raise HTTPException(status_code=422, detail=f"Missing required feature: {key}")
            if "Unknown" in definition.get("options", []):
                normalized[key] = "Unknown"
            else:
                normalized[key] = None
            continue

        if definition["type"] == "number":
            try:
                normalized[key] = float(value)
            except (TypeError, ValueError):
                raise HTTPException(status_code=422, detail=f"{key} must be numeric")
            continue

        options = definition.get("options", [])
        if isinstance(options[0], int):
            try:
                value = int(value)
            except (TypeError, ValueError):
                raise HTTPException(status_code=422, detail=f"{key} must be an integer enum")
        if value not in options:
            raise HTTPException(status_code=422, detail=f"{key} must be one of {options}")
        normalized[key] = value
    return normalized


@app.get("/health")
def health():
    return {
        "ok": MODEL is not None,
        "model_path": str(MODEL_PATH) if MODEL_PATH else None,
        "error": MODEL_LOAD_ERROR,
    }


@app.post("/predict")
def predict(payload: PredictRequest):
    if MODEL is None:
        raise HTTPException(status_code=503, detail=f"Model unavailable: {MODEL_LOAD_ERROR}")

    normalized = normalize_features(payload.features)
    
    # Apply categorical encoding to convert string values to numeric
    encoded_features = {}
    for feature_name in FEATURE_ORDER:
        value = normalized[feature_name]
        if feature_name in CATEGORY_ENCODINGS:
            # Convert categorical value to numeric index
            str_value = str(value)
            if str_value in CATEGORY_ENCODINGS[feature_name]:
                encoded_features[feature_name] = CATEGORY_ENCODINGS[feature_name][str_value]
            else:
                # Fallback: use the value as-is if not in encoding map
                encoded_features[feature_name] = value
        else:
            # Keep numeric values as-is
            encoded_features[feature_name] = value
    
    frame = pd.DataFrame([[encoded_features[name] for name in FEATURE_ORDER]], columns=FEATURE_ORDER)

    start = time.perf_counter()
    raw_pred = MODEL.predict(frame)[0]
    latency_ms = int((time.perf_counter() - start) * 1000)

    label_index = int(raw_pred) if str(raw_pred).isdigit() else None
    label = raw_pred
    if label_index is not None and 0 <= label_index < len(TARGET_LABELS):
        label = TARGET_LABELS[label_index]
    elif str(raw_pred) in TARGET_LABELS:
        label = str(raw_pred)

    confidence = None
    if hasattr(MODEL, "predict_proba"):
        try:
            probs = MODEL.predict_proba(frame)[0]
            confidence = float(np.max(probs))
        except Exception:
            confidence = None

    return {
        "prediction": {
            "label": label,
            "label_index": label_index,
            "confidence": confidence,
        },
        "meta": {
            "model": "xgboost-sklearn-pipeline",
            "latency_ms": latency_ms,
        },
    }
