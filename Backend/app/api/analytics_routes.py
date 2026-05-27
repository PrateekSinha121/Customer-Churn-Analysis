from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity

from app.services.analytics_service import (
    get_churn_analytics,
    get_feature_importance,
    get_kpi_analytics,
    get_chart_analytics,
    get_correlation_heatmap
)

analytics_bp = Blueprint("analytics", __name__)


def handle_service(service_function, *args):
    """Standardized service response handler."""
    response, status = service_function(*args)
    return jsonify(response), status


# Churn Summary Analytics
@analytics_bp.route("/summary/<int:dataset_id>", methods=["GET"])
@jwt_required()
def churn_summary(dataset_id):
    user_id = get_jwt_identity()
    return handle_service(get_churn_analytics, dataset_id, user_id)


# KPI Analytics
@analytics_bp.route("/kpis/<int:dataset_id>", methods=["GET"])
@jwt_required()
def kpis(dataset_id):
    user_id = get_jwt_identity()
    return handle_service(get_kpi_analytics, dataset_id, user_id)


# Feature Importance
@analytics_bp.route("/feature-importance", methods=["GET"])
@jwt_required()
def feature_importance():
    return handle_service(get_feature_importance)


# Chart Analytics
@analytics_bp.route("/charts/<int:dataset_id>", methods=["GET"])
@jwt_required()
def chart_analytics(dataset_id):
    user_id = get_jwt_identity()
    filters = request.args.to_dict()
    return handle_service(
        get_chart_analytics,
        dataset_id,
        user_id,
        filters
    )

# Correlation Heatmap Endpoint
@analytics_bp.route("/correlation/<int:dataset_id>", methods=["GET"])
@jwt_required()
def correlation_heatmap(dataset_id):
    """
    Returns correlation matrix for numeric features.
    """
    user_id = get_jwt_identity()
    response, status = get_correlation_heatmap(dataset_id, user_id)
    return jsonify(response), status
