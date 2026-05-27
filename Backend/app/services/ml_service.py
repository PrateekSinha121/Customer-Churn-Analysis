import os

from app.models.dataset_model import Dataset
from app.ml.predict import predict
from app.utils.response import success, error
from app.utils.logger import logger


def run_prediction(dataset_id, user_id):
    dataset = Dataset.query.filter_by(id=dataset_id, user_id=user_id).first()

    if not dataset:
        return error("Dataset not found"), 404

    if not os.path.exists(dataset.file_path):
        return error("File not found on server"), 404

    try:
        logger.info(f"Prediction started for dataset {dataset.id}")

        result = predict(dataset.file_path)

        return success(result, "Prediction completed"), 200

    except Exception as e:
        logger.error("Prediction failed", exc_info=True)
        return error("Prediction failed", str(e)), 500