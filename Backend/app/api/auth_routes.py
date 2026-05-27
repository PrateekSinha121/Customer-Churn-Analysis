from flask import Blueprint, request, jsonify
from app.services.auth_service import register_user, login_user
from flask_jwt_extended import jwt_required, get_jwt_identity

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    response, status = register_user(
        username=data.get("username"),
        email=data.get("email"),
        password=data.get("password"),
    )

    return jsonify(response), status


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    response, status = login_user(
        email=data.get("email"),
        password=data.get("password"),
    )

    return jsonify(response), status

@auth_bp.route("/protected", methods=["GET"])
@jwt_required()
def protected():
    user_id = int(get_jwt_identity())

    return jsonify({
        "message": "Access granted",
        "user_id": user_id
    }), 200
