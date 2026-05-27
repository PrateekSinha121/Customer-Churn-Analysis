import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Public Pages
import Login from "./pages/Login";
import Register from "./pages/Register";

// Protected Pages
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Analytics from "./pages/Analytics";
import Insights from "./pages/Insights";

// Route Guard
import ProtectedRoute from "./components/ProtectedRoute";

// 404 Page Component
const NotFound = () => (
  <div className="flex items-center justify-center h-screen bg-gray-100">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-red-500">404</h1>
      <p className="text-gray-600 mt-2">Page Not Found</p>
      <a
        href="/dashboard"
        className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Go to Dashboard
      </a>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect Root to Login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/analytics/:datasetId" element={<Analytics />} />

          {/* Insights: Feature Importance + Correlation Heatmap */}
          <Route path="/insights" element={<Insights />} />
        </Route>

        {/* Legacy Redirects */}
        <Route
          path="/feature-importance"
          element={<Navigate to="/insights" replace />}
        />
        <Route
          path="/analytics"
          element={<Navigate to="/dashboard" replace />}
        />

        {/* Catch-All Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;