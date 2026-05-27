import { NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Upload,
  BarChart3,
  LogOut,
} from "lucide-react";
import { logout } from "../utils/auth";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Preserve datasetId in navigation
  const queryParams = new URLSearchParams(location.search);
  const datasetId = queryParams.get("datasetId");

  const withDatasetId = (path) =>
    datasetId ? `${path}?datasetId=${datasetId}` : path;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Navigation items
  const navItems = [
    {
      name: "Dashboard",
      path: withDatasetId("/dashboard"),
      icon: LayoutDashboard,
    },
    {
      name: "Upload",
      path: "/upload",
      icon: Upload,
    },
    {
      name: "Insights",
      path: withDatasetId("/insights"),
      icon: BarChart3,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r shadow-sm flex flex-col">
      {/* Logo */}
      <div className="px-6 py-5 border-b">
        <h1 className="text-lg font-bold text-blue-600 leading-tight">
          Customer Churn
        </h1>
        <p className="text-xs text-gray-500">Analysis System</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={name}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
              }`
            }
          >
            <Icon size={18} />
            {name}
          </NavLink>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="px-4 pb-6 border-t">
        <button
          onClick={handleLogout}
          className="flex items-center w-full gap-3 px-3 py-2 mt-4 text-sm font-medium text-red-500 rounded-lg transition-all hover:bg-red-50"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;