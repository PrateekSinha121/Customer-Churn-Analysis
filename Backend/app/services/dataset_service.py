import os
import pandas as pd
from flask import current_app

from app.extensions import db
from app.models.dataset_model import Dataset
from app.utils.file_handler import save_file, delete_file
from app.utils.response import success, error
from app.utils.logger import logger
from app.ml.preprocess import prepare_features


# 📤 Upload Dataset
def upload_dataset(file, user_id):
    """
    Upload, validate, and store dataset metadata.
    """
    if not file:
        return error("No file provided"), 400

    upload_folder = current_app.config["UPLOAD_FOLDER"]

    # Save file
    file_data, err = save_file(file, upload_folder)
    if err:
        logger.warning(f"File upload failed: {err}")
        return error(err), 400

    try:
        file_path = file_data["file_path"]
        file_type = file_data["file_type"]

        # Read dataset
        if file_type == "csv":
            df = pd.read_csv(file_path)
        elif file_type == "xlsx":
            df = pd.read_excel(file_path)
        else:
            delete_file(file_path)
            return error("Unsupported file type"), 400

        # Validate and preprocess dataset
        df = prepare_features(df)

        # Store metadata
        dataset = Dataset(
            user_id=user_id,
            filename=file_data["filename"],
            original_name=file_data["original_name"],
            file_path=file_path,
            file_type=file_type,
            num_rows=df.shape[0],
            num_columns=df.shape[1],
        )

        db.session.add(dataset)
        db.session.commit()

        logger.info(f"Dataset uploaded successfully: ID={dataset.id}")

        return success(
            {
                "dataset_id": dataset.id,
                "filename": dataset.original_name,
                "rows": dataset.num_rows,
                "columns": dataset.num_columns,
                "file_type": dataset.file_type,
                "uploaded_at": dataset.uploaded_at.isoformat(),
            },
            "File uploaded successfully",
        ), 201

    except Exception as e:
        delete_file(file_data["file_path"])
        logger.error("Dataset processing failed", exc_info=True)
        return error("Invalid dataset", str(e)), 422


# 📥 Get All User Datasets
def get_user_datasets(user_id):
    """
    Retrieve all datasets uploaded by a specific user.
    """
    try:
        datasets = (
            Dataset.query.filter_by(user_id=user_id)
            .order_by(Dataset.uploaded_at.desc())
            .all()
        )

        result = [
            {
                "id": d.id,
                "name": d.original_name,
                "file_type": d.file_type,
                "rows": d.num_rows,
                "columns": d.num_columns,
                "uploaded_at": d.uploaded_at.isoformat(),
            }
            for d in datasets
        ]

        return success(result), 200

    except Exception as e:
        logger.error("Failed to retrieve datasets", exc_info=True)
        return error("Failed to fetch datasets", str(e)), 500


# 📄 Get Dataset by ID
def get_dataset_by_id(dataset_id, user_id):
    """
    Retrieve a specific dataset by ID.
    """
    try:
        dataset = Dataset.query.filter_by(
            id=dataset_id,
            user_id=user_id
        ).first()

        if not dataset:
            return error("Dataset not found"), 404

        return success(
            {
                "id": dataset.id,
                "name": dataset.original_name,
                "file_type": dataset.file_type,
                "rows": dataset.num_rows,
                "columns": dataset.num_columns,
                "uploaded_at": dataset.uploaded_at.isoformat(),
            }
        ), 200

    except Exception as e:
        logger.error("Failed to retrieve dataset", exc_info=True)
        return error("Failed to fetch dataset", str(e)), 500


# 📊 Preview Dataset
def preview_dataset(dataset_id, user_id, limit=100):
    """
    Retrieve a preview of the uploaded dataset.
    Returns the first `limit` rows.
    """
    try:
        dataset = Dataset.query.filter_by(
            id=dataset_id,
            user_id=user_id
        ).first()

        if not dataset:
            return error("Dataset not found"), 404

        if not os.path.exists(dataset.file_path):
            return error("Dataset file not found"), 404

        # Read dataset
        if dataset.file_type == "csv":
            df = pd.read_csv(dataset.file_path)
        elif dataset.file_type == "xlsx":
            df = pd.read_excel(dataset.file_path)
        else:
            return error("Unsupported file type"), 400

        df = df.head(limit)

        logger.info(f"Dataset preview generated: ID={dataset.id}")

        return success(
            {
                "dataset_id": dataset.id,
                "columns": df.columns.tolist(),
                "rows": df.to_dict(orient="records"),
                "total_rows": dataset.num_rows,
                "total_columns": dataset.num_columns,
            },
            "Dataset preview retrieved successfully",
        ), 200

    except Exception as e:
        logger.error("Failed to generate dataset preview", exc_info=True)
        return error("Failed to preview dataset", str(e)), 500


# 🗑 Delete Dataset
def delete_dataset(dataset_id, user_id):
    """
    Delete a dataset and its associated file.
    """
    try:
        dataset = Dataset.query.filter_by(
            id=dataset_id,
            user_id=user_id
        ).first()

        if not dataset:
            return error("Dataset not found"), 404

        # Delete file
        delete_file(dataset.file_path)

        # Delete database record
        db.session.delete(dataset)
        db.session.commit()

        logger.info(f"Dataset deleted successfully: ID={dataset.id}")

        return success(message="Dataset deleted successfully"), 200

    except Exception as e:
        db.session.rollback()
        logger.error("Dataset deletion failed", exc_info=True)
        return error("Failed to delete dataset", str(e)), 500