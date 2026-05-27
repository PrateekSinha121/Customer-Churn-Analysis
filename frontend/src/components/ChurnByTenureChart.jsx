import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

/**
 * Custom Tooltip Component
 */
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 shadow-md rounded-md p-2 text-sm">
        <p className="font-semibold text-gray-700">
          Tenure: {label}
        </p>
        <p className="text-red-500">
          Churned: {payload[0]?.value ?? 0}
        </p>
        <p className="text-green-600">
          Retained: {payload[1]?.value ?? 0}
        </p>
      </div>
    );
  }
  return null;
};

/**
 * ChurnByTenureChart Component
 */
const ChurnByTenureChart = ({ data = [] }) => {
  // Ensure data is always safe and numeric
  const formattedData = Array.isArray(data)
    ? data.map((item) => ({
        tenuregroup: item.tenuregroup || "N/A",
        yes: Number(item.yes) || 0,
        no: Number(item.no) || 0,
      }))
    : [];

  if (!formattedData.length) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-sm h-[320px] flex items-center justify-center">
        <p className="text-gray-500 text-sm">
          No tenure data available.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm h-[340px]">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Churn by Tenure
      </h3>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart
          data={formattedData}
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

          <XAxis
            dataKey="tenuregroup"
            tick={{ fontSize: 12 }}
            stroke="#6b7280"
          />

          <YAxis
            tick={{ fontSize: 12 }}
            stroke="#6b7280"
            allowDecimals={false}
          />

          <Tooltip content={<CustomTooltip />} />

          <Legend
            wrapperStyle={{ fontSize: "12px" }}
            iconType="circle"
          />

          <Line
            type="monotone"
            dataKey="yes"
            stroke="#ef4444"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
            name="Churned"
          />

          <Line
            type="monotone"
            dataKey="no"
            stroke="#22c55e"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
            name="Retained"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChurnByTenureChart;