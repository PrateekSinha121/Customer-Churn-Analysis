from flask_jwt_extended import create_access_token


def generate_token(user):
    return create_access_token(
        identity=str(user.id),   # 🔥 FIX HERE
        additional_claims={
            "email": user.email
        }
    )