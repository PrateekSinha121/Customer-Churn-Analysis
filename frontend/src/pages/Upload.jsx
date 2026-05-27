import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";

const Upload = () => {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDatasets();
  }, []);

  const fetchDatasets = async () => {
    try {
      setError("");
      const res = await API.get("/datasets/");
      setDatasets(res.data?.data || res.data || []);
    } catch (err) {
      console.error("Error fetching datasets:", err);
      setError("Failed to fetch datasets.");
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const allowedExtensions = [".csv", ".xlsx"];
    const isValid = allowedExtensions.some((ext) =>
      selectedFile.name.toLowerCase().endsWith(ext)
    );

    if (!isValid) {
      setError("Only CSV and XLSX files are allowed.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setMessage("");
    setError("");
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a CSV or XLSX file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setMessage("");
      setError("");

      const res = await API.post("/datasets/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const datasetId =
        res.data?.dataset_id ||
        res.data?.data?.dataset_id ||
        res.data?.id;

      if (!datasetId) {
        throw new Error("Dataset ID not returned from server.");
      }

      setMessage("File uploaded successfully!");
      setFile(null);
      fetchDatasets();

      setTimeout(() => {
        navigate(`/dashboard?datasetId=${datasetId}`);
      }, 500);
    } catch (err) {
      console.error("Upload Error:", err.response?.data || err.message);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Upload failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this dataset?")) {
      return;
    }

    try {
      setLoading(true);
      await API.delete(`/datasets/${id}`);
      fetchDatasets();
    } catch (err) {
      console.error("Delete Error:", err);
      setError("Failed to delete dataset.");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Analyze Dataset → Run prediction and navigate to Insights
   */
  const handleAnalyze = async (id) => {
    try {
      setLoading(true);
      setError("");

      // Generate predictions
      await API.post(`/ml/predict/${id}`);

      // Navigate to Insights page
      navigate(`/insights?datasetId=${id}`);
    } catch (err) {
      console.error("Prediction Error:", err.response?.data);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Prediction failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="container mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">Upload Dataset</h2>

        {/* Upload Section */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <input
            type="file"
            accept=".csv,.xlsx"
            onChange={handleFileChange}
            className="mb-4 block w-full border p-2 rounded"
          />

          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>

          {message && (
            <p className="mt-3 text-sm text-green-600">{message}</p>
          )}
          {error && (
            <p className="mt-3 text-sm text-red-600">{error}</p>
          )}
        </div>

        {/* Dataset History */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">
            Previously Uploaded Datasets
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200 text-gray-700">
                  <th className="p-2">ID</th>
                  <th className="p-2">Name</th>
                  <th className="p-2">Rows</th>
                  <th className="p-2">Columns</th>
                  <th className="p-2">Uploaded At</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {datasets.length > 0 ? (
                  datasets.map((dataset) => (
                    <tr key={dataset.id} className="text-center border-t">
                      <td className="p-2">{dataset.id}</td>
                      <td className="p-2">
                        {dataset.original_name || "N/A"}
                      </td>
                      <td className="p-2">
                        {dataset.num_rows ?? dataset.rows ?? "-"}
                      </td>
                      <td className="p-2">
                        {dataset.num_columns ?? dataset.columns ?? "-"}
                      </td>
                      <td className="p-2">
                        {dataset.uploaded_at
                          ? new Date(
                              dataset.uploaded_at
                            ).toLocaleString()
                          : "-"}
                      </td>
                      <td className="p-2 space-x-2">
                        <button
                          onClick={() => handleAnalyze(dataset.id)}
                          disabled={loading}
                          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 disabled:opacity-50"
                        >
                          Analyze
                        </button>

                        <button
                          onClick={() =>
                            navigate(`/dashboard?datasetId=${dataset.id}`)
                          }
                          className="bg-indigo-500 text-white px-3 py-1 rounded hover:bg-indigo-600"
                        >
                          View
                        </button>

                        <button
                          onClick={() => handleDelete(dataset.id)}
                          disabled={loading}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="p-4 text-gray-500 text-center">
                      No datasets uploaded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;