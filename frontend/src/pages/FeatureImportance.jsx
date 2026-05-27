import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/axios";
import Sidebar from "../components/Sidebar";

const Insights = () => {
  const [searchParams] = useSearchParams();
  const datasetId = searchParams.get("datasetId");

  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatureImportance = async () => {
      try {
        const res = await API.get(
          `/analytics/feature-importance/${datasetId}`
        );
        setFeatures(res.data.top_features || []);
      } catch (err) {
        console.error("Error fetching feature importance:", err);
      } finally {
        setLoading(false);
      }
    };

    if (datasetId) fetchFeatureImportance();
  }, [datasetId]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 ml-64 p-6">
        <h1 className="text-2xl font-semibold mb-6">
          Feature Importance Insights
        </h1>

        <p className="mb-4 text-gray-600">
          Dataset ID: <strong>{datasetId}</strong>
        </p>

        {loading ? (
          <p>Loading insights...</p>
        ) : (
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left">Feature</th>
                  <th className="p-2 text-left">Importance</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <tr key={index} className="border-t">
                    <td className="p-2">{feature.feature}</td>
                    <td className="p-2">
                      {feature.importance.toFixed(4)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default Insights;