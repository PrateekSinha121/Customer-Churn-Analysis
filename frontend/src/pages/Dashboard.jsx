import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/axios";

// Layout Components
import Sidebar from "../components/Sidebar";

// Data Components
import DatasetStats from "../components/DatasetStats";
import DatasetTable from "../components/DatasetTable";

// Visualization Components
import ChurnPieChart from "../components/ChurnPieChart";
import FilterPanel from "../components/FilterPanel";
import ChurnByContractChart from "../components/ChurnByContractChart";
import ChurnByPaymentChart from "../components/ChurnByPaymentChart";
import ChurnByTenureChart from "../components/ChurnByTenureChart";

// Utility: Number Formatting
const formatNumber = (num) =>
  num !== undefined && num !== null
    ? new Intl.NumberFormat().format(num)
    : "-";

// Reusable KPI Card
const KpiCard = ({ title, value, color }) => (
  <div className={`rounded-lg shadow-sm p-3 text-white ${color}`}>
    <p className="text-[11px] uppercase font-medium tracking-wide opacity-90">
      {title}
    </p>
    <h2 className="text-lg font-bold">{value}</h2>
  </div>
);

// Reusable Section Wrapper
const Section = ({ title, children }) => (
  <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
    <h3 className="text-base font-semibold text-gray-700 mb-4">
      {title}
    </h3>
    {children}
  </div>
);

const Dashboard = () => {
  const [searchParams] = useSearchParams();
  const datasetId = searchParams.get("datasetId");

  const [preview, setPreview] = useState(null);
  const [summary, setSummary] = useState(null);
  const [kpis, setKpis] = useState(null);
  const [charts, setCharts] = useState(null);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch Dashboard Data
  useEffect(() => {
    if (!datasetId) return;

    const fetchDashboardData = async () => {
      setLoading(true);
      setError("");

      try {
        const [previewRes, summaryRes, kpiRes] = await Promise.all([
          API.get(`/datasets/preview/${datasetId}?limit=10`),
          API.get(`/analytics/summary/${datasetId}`),
          API.get(`/analytics/kpis/${datasetId}`),
        ]);

        setPreview(previewRes.data?.data);
        setSummary(summaryRes.data?.data);
        setKpis(kpiRes.data?.data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [datasetId]);

  // Fetch Chart Analytics
  useEffect(() => {
    if (!datasetId) return;

    const fetchCharts = async () => {
      try {
        const query = new URLSearchParams(filters).toString();
        const url = query
          ? `/analytics/charts/${datasetId}?${query}`
          : `/analytics/charts/${datasetId}`;

        const res = await API.get(url);
        setCharts(res.data?.data);
      } catch (err) {
        console.error("Chart fetch error:", err);
      }
    };

    fetchCharts();
  }, [datasetId, filters]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-6 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold text-gray-800">
              Analytics Dashboard
            </h1>
            {datasetId && (
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-md text-xs font-medium">
                Dataset ID: {datasetId}
              </span>
            )}
          </div>

          {/* Empty State */}
          {!datasetId && (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <h2 className="text-lg font-semibold mb-2">
                Welcome to ChurnAI
              </h2>
              <p className="text-gray-500">
                Upload a dataset to generate insights.
              </p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-100 text-red-600 p-4 rounded-lg mb-6">
              {error}
            </div>
          )}

          {/* Loader */}
          {loading && (
            <div className="flex justify-center py-10">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {/* Dashboard Content */}
          {!loading && datasetId && (
            <>
              {/* Dataset Statistics */}
              {preview && <DatasetStats preview={preview} />}

              {/* KPI Section */}
              {kpis && (
                <Section title="Key Performance Indicators">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    <KpiCard title="Total Customers" value={formatNumber(kpis.total_customers)} color="bg-blue-500" />
                    <KpiCard title="Active Customers" value={formatNumber(kpis.active_customers)} color="bg-green-500" />
                    <KpiCard title="Churn Rate" value={`${kpis.churn_rate}%`} color="bg-red-500" />
                    <KpiCard title="Monthly Revenue" value={`$${formatNumber(kpis.monthly_revenue)}`} color="bg-indigo-500" />
                    <KpiCard title="Avg Tenure" value={formatNumber(kpis.average_tenure)} color="bg-purple-500" />
                    <KpiCard title="Predicted Churn" value={formatNumber(kpis.predicted_churners)} color="bg-orange-500" />
                  </div>
                </Section>
              )}

              {/* Churn Summary */}
              {summary && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Section title="Churn Summary">
                    <div className="grid grid-cols-2 gap-4">
                      <KpiCard title="Total" value={formatNumber(summary.total_customers)} color="bg-blue-500" />
                      <KpiCard title="Churn" value={formatNumber(summary.churn_count)} color="bg-red-500" />
                      <KpiCard title="Retained" value={formatNumber(summary.no_churn_count)} color="bg-green-500" />
                      <KpiCard title="Rate" value={`${summary.churn_rate}%`} color="bg-purple-500" />
                    </div>
                  </Section>

                  <Section title="Churn Distribution">
                    <div className="flex justify-center items-center h-[280px]">
                      <ChurnPieChart
                        churn={summary.churn_count}
                        noChurn={summary.no_churn_count}
                      />
                    </div>
                  </Section>
                </div>
              )}

              {/* Filters */}
              {charts && (
                <Section title="Filters">
                  <FilterPanel filters={filters} setFilters={setFilters} />
                </Section>
              )}

              {/* Visual Insights */}
              {charts && (
                <Section title="Visual Insights">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <ChurnByContractChart data={charts.churn_by_contract} />
                    <ChurnByPaymentChart data={charts.churn_by_payment} />
                    <ChurnByTenureChart data={charts.churn_by_tenure} />
                  </div>
                </Section>
              )}

              {/* Dataset Preview */}
              {preview && (
                <Section title="Dataset Preview (First 10 Rows)">
                  <div className="overflow-x-auto">
                    <DatasetTable preview={preview} />
                  </div>
                </Section>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;