import os

from dotenv import load_dotenv
load_dotenv()

from flask import Flask
from flask_cors import CORS

from .config import Config
from .extensions import db, migrate, jwt
from app.api import register_routes
from app.api.analytics_routes import analytics_bp
from app.api.dataset_routes import dataset_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Enable CORS for React Frontend
    CORS(
        app,
        resources={r"/api/*": {"origins": "http://localhost:5173"}},
        supports_credentials=True,
    )

    # Initialize Flask Extensions
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)

    # Ensure Upload Directory Exists
    upload_folder = app.config.get("UPLOAD_FOLDER", "uploads")
    os.makedirs(upload_folder, exist_ok=True)

    # Register API Routes
    register_routes(app)

    # Health Check Route
    @app.route("/api/health", methods=["GET"])
    def health_check():
        return {
            "status": "healthy",
            "message": "Customer Churn Analysis API is running"
        }, 200

    # Global Error Handlers
    @app.errorhandler(404)
    def not_found(error):
        return {
            "success": False,
            "message": "Resource not found"
        }, 404

    @app.errorhandler(500)
    def internal_server_error(error):
        return {
            "success": False,
            "message": "Internal server error"
        }, 500

    return app