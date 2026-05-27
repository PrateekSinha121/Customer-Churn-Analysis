import joblib
import os
from app.config import Config

_model = None


def load_model():
    global _model

    if _model is None:
        if not os.path.exists(Config.MODEL_PATH):
            raise FileNotFoundError("Model file not found. Train the model first.")

        _model = joblib.load(Config.MODEL_PATH)

    return _model