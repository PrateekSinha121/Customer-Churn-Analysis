# Frontend (React + Vite) - Customer Churn Analysis System

This is the React frontend for the Customer Churn Analysis System. It provides UI for:
- User authentication (login/register)
- Uploading customer churn datasets
- Viewing dataset preview and stats
- Dashboard KPIs and churn analytics
- Charts (churn by contract/payment/tenure)
- Feature importance and correlation heatmap
- ML prediction insights

---

## Tech Stack
- React
- Vite
- Tailwind CSS
- Axios (API calls)

---

## Prerequisites
- Node.js (LTS recommended)
- Backend must be running and CORS-enabled

---

## Setup
From `frontend/`:

```bash
npm install
```

---

## Run (Development)
```bash
npm run dev
```

The dev server typically runs on:
- `http://localhost:5173`

---

## Build (Production)
```bash
npm run build
npm run preview
```

---

## Environment / Backend URL
API calls are made via `src/api/axios.js`. Update the base URL there if your backend runs on a different host/port.

---

## Frontend Pages (Route-level)
(Actual routing is defined in `src/App.jsx`.) Common pages in this project:
- Dashboard
- Upload
- Analytics
- Feature Importance
- Insights
- Login / Register

---

## Key Components
- `src/components/DatasetTable.jsx` - dataset list/preview tables
- `src/components/DatasetStats.jsx` - dataset summary stats
- `src/components/*Chart*.jsx` - visualization components
- `src/components/ProtectedRoute.jsx` - JWT-protected routes
- `src/components/Navbar.jsx` / `Sidebar.jsx` - layout UI

---

## Notes
- Authentication uses JWT; protected pages call backend endpoints with credentials/authorization.
- If charts/analytics appear empty, verify the backend endpoints under `/api/*` match what the frontend expects.

