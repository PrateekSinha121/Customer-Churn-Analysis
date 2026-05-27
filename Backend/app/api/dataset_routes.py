from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from app.services.dataset_service import (
    upload_dataset,
    delete_dataset,
    get_user_datasets,
    get_dataset_by_id,
    preview_dataset,
)

# Blueprint for dataset-related routes
dataset_bp = Blueprint("datasets", __name__)


# 📤 Upload Dataset
@dataset_bp.route("/upload", methods=["POST"])
@jwt_required()
def upload_dataset_route():
    """
    Upload a dataset (CSV/XLSX).
    Validates schema, stores the file, and saves metadata.
    """
    user_id = get_jwt_identity()
    file = request.files.get("file")

    if not file:
        return jsonify({
            "success": False,
            "message": "No file provided."
        }), 400

    response, status = upload_dataset(file, user_id)
    return jsonify(response), status


# 📥 Get All User Datasets
@dataset_bp.route("/", methods=["GET"])
@jwt_required()
def list_datasets():
    """
    Retrieve all datasets uploaded by the authenticated user.
    """
    user_id = get_jwt_identity()
    response, status = get_user_datasets(user_id)
    return jsonify(response), status


# 📄 Get Dataset by ID
@dataset_bp.route("/<int:dataset_id>", methods=["GET"])
@jwt_required()
def get_dataset_route(dataset_id):
    """
    Retrieve metadata for a specific dataset.
    """
    user_id = get_jwt_identity()
    response, status = get_dataset_by_id(dataset_id, user_id)
    return jsonify(response), status


# 📊 Preview Dataset
@dataset_bp.route("/preview/<int:dataset_id>", methods=["GET"])
@jwt_required()
def preview_dataset_route(dataset_id):
    """
    Preview the first N rows of a dataset.
    Default limit is 10 rows.
    Example:
        GET /api/datasets/preview/5?limit=10
    """
    user_id = get_jwt_identity()

    try:
        limit = int(request.args.get("limit", 10))
        limit = max(1, min(limit, 100))  # Restrict between 1 and 100
    except ValueError:
        return jsonify({
            "success": False,
            "message": "Invalid limit value."
        }), 400

    response, status = preview_dataset(dataset_id, user_id, limit)
    return jsonify(response), status


# 🗑 Delete Dataset
@dataset_bp.route("/<int:dataset_id>", methods=["DELETE"])
@jwt_required()
def delete_dataset_route(dataset_id):
    """
    Delete a dataset and its associated file.
    """
    user_id = get_jwt_identity()
    response, status = delete_dataset(dataset_id, user_id)
    return jsonify(response), status