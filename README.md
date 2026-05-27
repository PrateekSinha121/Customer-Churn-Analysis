# Customer Churn Analysis System

This repository contains a full-stack **Customer Churn Analysis** web application:

- **Frontend**: React + Vite UI for authentication, dataset upload/preview, dashboards, analytics charts, and ML insights.
- **Backend**: Flask REST API providing JWT authentication, dataset management, churn analytics, and ML prediction.

---

## Repository structure

- `frontend/` – React frontend
- `Backend/` – Flask backend

For detailed documentation:
- `frontend/README.md`
- `Backend/README.md`

---

## How the frontend connects to the backend

- The frontend API client is configured in `frontend/src/api/axios.js`.
- API base URL is currently set to:
  - `http://127.0.0.1:5000/api`
- Backend is expected to expose JWT-protected endpoints under:
  - `/api/auth`
  - `/api/datasets`
  - `/api/analytics`
  - `/api/ml`

---

## Quick start

### 1) Start the backend

From `Backend/`:

```bash
python -m venv .venv
# Activate your venv (examples):
# PowerShell: .\ .venv\Scripts\Activate.ps1
# cmd.exe:     .venv\Scripts\activate
pip install -r requirements.txt
python run.py
```

### 2) Start the frontend

From `frontend/`:

```bash
npm install
npm run dev
```

Frontend typically runs on:
- `http://localhost:5173`

---

## What’s included

### Frontend capabilities
- Login/Register (JWT protected routing via `src/components/ProtectedRoute.jsx`)
- Dataset upload and preview
- Dashboard KPIs
- Analytics pages and visualizations (charts, feature importance, correlation heatmap)
- ML-related insights

### Backend capabilities
- JWT authentication
- Dataset upload and CRUD operations
- Analytics computations (summary, KPIs, feature importance, correlation)
- ML prediction endpoint

---

## Documentation

- Frontend setup, run, and UI overview: `frontend/README.md`
- Backend setup, API endpoints, and architecture overview: `Backend/README.md`

