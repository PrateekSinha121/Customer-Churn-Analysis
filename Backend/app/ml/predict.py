import os
import pandas as pd

from app.ml.model_loader import load_model
from app.ml.preprocess import prepare_features


def predict(file_path):
    
    # 🔒 1. File existence check (critical)
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"File not found: {file_path}")

    # 📂 2. Load dataset
    try:
        df = pd.read_csv(file_path)
    except Exception as e:
        raise ValueError(f"Failed to read dataset: {str(e)}")

    # 🧠 3. Prepare features (single source of truth)
    try:
        df = prepare_features(df)
    except Exception as e:
        raise ValueError(f"Data preprocessing failed: {str(e)}")

    # 🤖 4. Load model
    try:
        model = load_model()
    except Exception as e:
        raise RuntimeError(f"Model loading failed: {str(e)}")

    # 🔮 5. Prediction
    try:
        predictions = model.predict(df)
        probabilities = model.predict_proba(df)[:, 1]
    except Exception as e:
        raise RuntimeError(f"Prediction failed: {str(e)}")

    # 📊 6. Format response
    return {
        "total_records": len(df),
        "churn_predictions": predictions.tolist(),
        "churn_probabilities": probabilities.tolist()
    }