import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";

const Analytics = () => {
  const [searchParams] = useSearchParams();
  const datasetId = searchParams.get("datasetId");

  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeatureImportance = async () => {
      if (!datasetId) return;

      try {
        const res = await API.get(
          `/analytics/feature-importance/${datasetId}`
        );
        setFeatures(res.data?.top_features || []);
      } catch (err) {
        console.error("Error fetching feature importance:", err);
        setError("Failed to load feature importance.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeatureImportance();
  }, [datasetId]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="container mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">
          Feature Importance (Insights)
        </h2>

        <p className="mb-4 text-gray-600">
          Dataset ID: <strong>{datasetId}</strong>
        </p>

        {loading && <p>Loading insights...</p>}
        {error && <p className="text-red-600">{error}</p>}

        {!loading && !error && (
          <div className="bg-white shadow-md rounded-lg p-6">
            <table className="w-full text-sm">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-2 text-left">Feature</th>
                  <th className="p-2 text-left">Importance</th>
                </tr>
              </thead>
              <tbody>
                {features.length > 0 ? (
                  features.map((feature, index) => (
                    <tr key={index} className="border-t">
                      <td className="p-2">{feature.feature}</td>
                      <td className="p-2">
                        {feature.importance.toFixed(4)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="2" className="p-4 text-center text-gray-500">
                      No feature importance data available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;