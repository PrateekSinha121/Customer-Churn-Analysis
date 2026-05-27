# Backend (Customer Churn Analysis API)

This backend is a Flask REST API that powers the Customer Churn Analysis System. It supports:
- User authentication (JWT)
- Uploading CSV/XLSX datasets
- Returning dataset previews + metadata
- Computing churn analytics, KPIs, feature importance
- Providing chart-ready analytics + correlation heatmap data
- Predicting churn using a trained ML model

---

## Tech Stack
- Flask
- Flask-CORS
- Flask-JWT-Extended
- Flask-SQLAlchemy + Flask-Migrate
- Pandas / NumPy / scikit-learn / joblib

---

## Project Structure (high level)
- `run.py` - application entry point
- `app/`
  - `__init__.py` - `create_app()` factory, CORS, route registration
  - `config.py` - configuration via environment variables
  - `extensions.py` - SQLAlchemy/JWT extensions
  - `api/`
    - `auth_routes.py` - register/login endpoints
    - `dataset_routes.py` - dataset upload/list/preview/delete
    - `analytics_routes.py` - analytics/charts/correlation endpoints
    - `ml_routes.py` - ML prediction endpoint
  - `services/`
    - `dataset_service.py` - dataset CRUD and file handling
    - `analytics_service.py` - KPI/chart/correlation computations
  - `ml/`
    - `train.py`, `predict.py`, `model_loader.py`, `preprocess.py`
  - `models/`
    - `user_model.py`, `dataset_model.py`
  - `utils/`

---

## Requirements
See `requirements.txt`.

---

## Setup

### 1) Create/activate a virtual environment
Example (PowerShell):
```powershell
cd "Backend"
python -m venv .venv
.\ .venv\Scripts\Activate.ps1
```

### 2) Install dependencies
```powershell
pip install -r requirements.txt
```

### 3) Configure environment variables
The app uses these (fallbacks exist in code, but you should set them):
- `SECRET_KEY`
- `JWT_SECRET_KEY`
- `DATABASE_URL`

You can create a `.env` file in the repo root (or ensure the variables are available to the process).

### 4) Run migrations (if using a real DB)
If `DATABASE_URL` points to PostgreSQL (as implied by `psycopg2-binary`):
- Initialize migrations and upgrade.

(Commands depend on how you created migrations; see Flask-Migrate usage.)

---

## Run the Server
From `Backend/`:
```powershell
python run.py
```
By default this starts Flask in debug mode.

Health check:
- `GET /api/health`

---

## API Endpoints
Base URLs (from route registration):
- Auth: `/api/auth`
- Datasets: `/api/datasets`
- Analytics: `/api/analytics`
- ML: `/api/ml`

### Auth (JWT)
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET  /api/auth/protected`

### Datasets (JWT required)
- `POST   /api/datasets/upload`
  - `multipart/form-data`
  - field: `file` (CSV or XLSX)
- `GET    /api/datasets/` (list user datasets)
- `GET    /api/datasets/<dataset_id>` (metadata)
- `GET    /api/datasets/preview/<dataset_id>?limit=10` (default `limit=10`, max 100)
- `DELETE /api/datasets/<dataset_id>`

### Analytics (JWT required)
- `GET /api/analytics/summary/<dataset_id>`
- `GET /api/analytics/kpis/<dataset_id>`
- `GET /api/analytics/feature-importance`
- `GET /api/analytics/charts/<dataset_id>`
  - accepts optional query parameters used as filters
- `GET /api/analytics/correlation/<dataset_id>`

### ML
- `POST /api/ml/predict/<dataset_id>`

---

## ML Model
The model is loaded by `app/ml/model_loader.py` and served via `app/ml/predict.py`.
Training script exists at `app/ml/train.py`.

`app/config.py` expects a persisted model at:
- `app/ml/churn_model.pkl`

---

## Notes / Assumptions
- Uploaded files are stored under the configured `UPLOAD_FOLDER` (defaults to `Backend/uploads`).
- Endpoints use JWT identity to scope dataset access to the authenticated user.
- CORS is enabled for the React dev server at `http://localhost:5173`.

