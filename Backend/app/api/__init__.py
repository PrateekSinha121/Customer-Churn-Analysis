from .auth_routes import auth_bp
from .dataset_routes import dataset_bp
from .ml_routes import ml_bp
from .analytics_routes import analytics_bp


def register_routes(app):
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(dataset_bp, url_prefix="/api/datasets")
    app.register_blueprint(ml_bp, url_prefix="/api/ml")
    app.register_blueprint(analytics_bp, url_prefix="/api/analytics")