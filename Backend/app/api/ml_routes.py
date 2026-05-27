from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.ml_service import run_prediction

ml_bp = Blueprint("ml", __name__)


@ml_bp.route("/predict/<int:dataset_id>", methods=["POST"])
@jwt_required()
def predict_dataset(dataset_id):
    user_id = get_jwt_identity()

    response, status = run_prediction(dataset_id, user_id)

    return jsonify(response), status