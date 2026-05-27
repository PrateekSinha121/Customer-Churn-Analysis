from app.models.user_model import User
from app.extensions import db
from flask_jwt_extended import create_access_token
from app.utils.jwt_helper import generate_token
from app.utils.response import success, error


def register_user(username, email, password):
    if User.query.filter_by(email=email).first():
        return error("Email already exists"), 400

    if User.query.filter_by(username=username).first():
        return error("Username already exists"), 400

    user = User(username=username, email=email)
    user.set_password(password)

    db.session.add(user)
    db.session.commit()

    return success(message="User registered successfully"), 201


def login_user(email, password):
    user = User.query.filter_by(email=email).first()

    if not user or not user.check_password(password):
        return error("Invalid credentials"), 401

    access_token = generate_token(user)

    return success({
        "access_token": access_token
    }, "Login successful"), 200