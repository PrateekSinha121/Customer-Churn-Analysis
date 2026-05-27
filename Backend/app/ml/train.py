import pandas as pd
import joblib
import os

from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

from app.ml.preprocess import prepare_features, build_preprocessor

MODEL_PATH = os.path.join("app", "ml", "churn_model.pkl")


def train_model(file_path):
    df = pd.read_csv(file_path)

    # ✅ Clean + validate (requires churn)
    df = prepare_features(df, require_target=True)

    # ✅ Target
    y = df["churn"].apply(lambda x: 1 if str(x).lower() == "yes" else 0)

    # ✅ Features
    X = df.drop(columns=["churn"])

    pipeline = Pipeline([
        ("preprocessor", build_preprocessor()),
        ("model", LogisticRegression(max_iter=1000))
    ])

    pipeline.fit(X, y)

    joblib.dump(pipeline, MODEL_PATH)

    return f"Model trained and saved at {os.path.abspath(MODEL_PATH)}"