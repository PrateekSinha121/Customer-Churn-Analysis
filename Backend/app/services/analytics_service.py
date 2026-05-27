import os
import pandas as pd
from app.models.dataset_model import Dataset
from app.ml.predict import predict
from app.ml.model_loader import load_model
from app.utils.response import success, error
from app.utils.logger import logger


# =========================================================
# Utility Functions
# =========================================================

def _get_dataset(dataset_id, user_id):
    """Fetch dataset metadata and validate file existence."""
    dataset = Dataset.query.filter_by(
        id=dataset_id,
        user_id=user_id
    ).first()

    if not dataset:
        return None, error("Dataset not found"), 404

    if not os.path.exists(dataset.file_path):
        return None, error("File not found on server"), 404

    return dataset, None, None


def load_dataset(dataset_id, user_id):
    """Load dataset into a pandas DataFrame with normalized columns."""
    dataset, err_response, status = _get_dataset(dataset_id, user_id)
    if err_response:
        return None, None, (err_response, status)

    try:
        if dataset.file_path.lower().endswith(".csv"):
            df = pd.read_csv(dataset.file_path)
        else:
            df = pd.read_excel(dataset.file_path)

        # Normalize column names
        df.columns = (
            df.columns.str.strip()
            .str.lower()
            .str.replace(" ", "", regex=False)
        )

        return df, dataset, None

    except Exception as e:
        logger.error("Failed to load dataset", exc_info=True)
        return None, None, (error("Failed to load dataset", str(e)), 500)


# =========================================================
# Churn Summary Analytics
# =========================================================

def get_churn_analytics(dataset_id, user_id):
    """Return churn prediction statistics."""
    dataset, err_response, status = _get_dataset(dataset_id, user_id)
    if err_response:
        return err_response, status

    try:
        result = predict(dataset.file_path)
        predictions = result["churn_predictions"]

        total = len(predictions)
        churn_count = int(sum(predictions))
        no_churn_count = total - churn_count
        churn_rate = round((churn_count / total) * 100, 2) if total else 0

        return success({
            "total_customers": total,
            "churn_count": churn_count,
            "no_churn_count": no_churn_count,
            "churn_rate": churn_rate
        }), 200

    except Exception as e:
        logger.error("Churn analytics failed", exc_info=True)
        return error("Analytics failed", str(e)), 500


# KPI Analytics

def get_kpi_analytics(dataset_id, user_id):
    """Return key performance indicators for the dashboard."""
    df, dataset, err = load_dataset(dataset_id, user_id)
    if err:
        return err

    try:
        # Convert numeric columns safely
        for col in ["monthlycharges", "totalcharges", "tenure"]:
            if col in df.columns:
                df[col] = pd.to_numeric(df[col], errors="coerce")

        total_customers = len(df)

        churn_count = 0
        churn_rate = 0
        active_customers = total_customers

        if "churn" in df.columns:
            churn_series = df["churn"].astype(str).str.lower()
            churn_count = int((churn_series == "yes").sum())
            active_customers = total_customers - churn_count
            churn_rate = round(
                (churn_count / total_customers) * 100, 2
            ) if total_customers else 0

        monthly_revenue = round(
            df.get("monthlycharges", pd.Series(dtype=float)).sum(), 2
        )

        average_tenure = round(
            df.get("tenure", pd.Series(dtype=float)).mean(), 2
        )

        # Predicted churners using ML model
        prediction_result = predict(dataset.file_path)
        predicted_churners = int(
            sum(prediction_result["churn_predictions"])
        )

        return success({
            "total_customers": int(total_customers),
            "active_customers": int(active_customers),
            "churn_rate": churn_rate,
            "monthly_revenue": float(monthly_revenue),
            "average_tenure": float(average_tenure),
            "predicted_churners": predicted_churners
        }), 200

    except Exception as e:
        logger.error("KPI analytics failed", exc_info=True)
        return error("KPI analytics failed", str(e)), 500


# Feature Importance

def get_feature_importance():
    """Return feature importance from the trained ML model."""
    try:
        pipeline = load_model()
        preprocessor = pipeline.named_steps["preprocessor"]
        model = pipeline.named_steps["model"]

        feature_names = preprocessor.get_feature_names_out()
        coefficients = model.coef_[0]

        feature_importance = [
            {
                "feature": name.split("__")[-1].replace("_", " ").title(),
                "importance": float(coef),
                "impact": (
                    "increases churn" if coef > 0
                    else "reduces churn"
                ),
            }
            for name, coef in zip(feature_names, coefficients)
        ]

        feature_importance.sort(
            key=lambda x: abs(x["importance"]),
            reverse=True
        )

        return success({
            "top_features": feature_importance[:20]
        }), 200

    except Exception as e:
        logger.error("Feature importance failed", exc_info=True)
        return error("Feature importance failed", str(e)), 500


# Chart Analytics for Visualizations

def get_chart_analytics(dataset_id, user_id, filters=None):
    """
    Generate chart-ready analytics with optional filters.
    """
    df, _, err = load_dataset(dataset_id, user_id)
    if err:
        return err

    try:
        if "churn" not in df.columns:
            return error("Column 'churn' not found in dataset"), 400

        df["churn"] = df["churn"].astype(str).str.strip().str.lower()

        # Apply filters
        if filters:
            for key, value in filters.items():
                if value and key in df.columns:
                    df = df[df[key].astype(str) == value]

        def group_data(column):
            if column not in df.columns:
                return []
            grouped = (
                df.groupby([column, "churn"])
                .size()
                .unstack(fill_value=0)
                .reset_index()
            )
            return grouped.to_dict(orient="records")

        # Tenure grouping
        churn_by_tenure = []
        if "tenure" in df.columns:
            df["tenure"] = pd.to_numeric(df["tenure"], errors="coerce")
            df["tenuregroup"] = pd.cut(
                df["tenure"],
                bins=[0, 12, 24, 36, 48, 60, 72],
                labels=["0-12", "12-24", "24-36",
                        "36-48", "48-60", "60-72"],
                include_lowest=True
            )
            churn_by_tenure = group_data("tenuregroup")

        return success({
            "churn_by_contract": group_data("contract"),
            "churn_by_payment": group_data("paymentmethod"),
            "churn_by_tenure": churn_by_tenure
        }), 200

    except Exception as e:
        logger.error("Chart analytics failed", exc_info=True)
        return error("Chart analytics failed", str(e)), 500

# Correlation Heatmap Analytics
def get_correlation_heatmap(dataset_id, user_id):
    """
    Generate correlation matrix for numeric features.
    Returns data formatted for frontend heatmap visualization.
    """
    df, _, err = load_dataset(dataset_id, user_id)
    if err:
        return err

    try:
        # Convert relevant columns to numeric safely
        for col in ["tenure", "monthlycharges", "totalcharges"]:
            if col in df.columns:
                df[col] = pd.to_numeric(df[col], errors="coerce")

        # Select only numeric columns
        numeric_df = df.select_dtypes(include=["number"])

        if numeric_df.empty:
            return error("No numeric columns available for correlation"), 400

        # Compute correlation matrix
        corr_matrix = numeric_df.corr().round(2)

        return success({
            "labels": corr_matrix.columns.tolist(),
            "matrix": corr_matrix.values.tolist()
        }), 200

    except Exception as e:
        logger.error("Correlation heatmap failed", exc_info=True)
        return error("Correlation heatmap failed", str(e)), 500