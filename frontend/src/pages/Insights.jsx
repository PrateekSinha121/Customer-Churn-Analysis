import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import FeatureImportanceChart from "../components/FeatureImportanceChart";
import CorrelationHeatmap from "../components/CorrelationHeatmap";
import API from "../api/axios";

const Section = ({ title, children }) => (
  <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
    <h2 className="text-lg font-semibold text-gray-800 mb-4">
      {title}
    </h2>
    {children}
  </div>
);

const Insights = () => {
  const [searchParams] = useSearchParams();
  const datasetId = searchParams.get("datasetId");

  const [featureImportance, setFeatureImportance] = useState([]);
  const [correlation, setCorrelation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!datasetId) return;

    const fetchInsights = async () => {
      setLoading(true);
      try {
        const [featureRes, corrRes] = await Promise.all([
          API.get("/analytics/feature-importance"),
          API.get(`/analytics/correlation/${datasetId}`),
        ]);

        setFeatureImportance(
          featureRes.data?.data?.top_features || []
        );
        setCorrelation(corrRes.data?.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load insights.");
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, [datasetId]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold text-gray-800">
              Insights
            </h1>
            {datasetId && (
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-md text-xs font-medium">
                Dataset ID: {datasetId}
              </span>
            )}
          </div>

          {!datasetId && (
            <div className="bg-white p-6 rounded-lg shadow-sm text-center text-gray-500">
              Please select a dataset from the Dashboard.
            </div>
          )}

          {error && (
            <div className="bg-red-100 text-red-600 p-4 rounded-lg mb-6">
              {error}
            </div>
          )}

          {loading && (
            <div className="flex justify-center py-10">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {!loading && datasetId && (
            <>
              {/* Feature Importance */}
              <Section title="Feature Importance">
                <FeatureImportanceChart
                  data={featureImportance}
                />
                <p className="text-xs text-gray-500 mt-3">
                  Based on the trained machine learning model and
                  independent of dashboard filters.
                </p>
              </Section>

              {/* Correlation Heatmap */}
              <Section title="Correlation Heatmap">
                <CorrelationHeatmap data={correlation} />
                <p className="text-xs text-gray-500 mt-3">
                  Displays relationships between numerical features
                  across the dataset.
                </p>
              </Section>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Insights;