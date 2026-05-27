import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// Custom Bar Shape
const CustomBar = ({ x, y, width, height, payload }) => {
  const fillColor =
    payload.importance >= 0 ? "#ef4444" : "#22c55e"; // Red / Green

  return (
    <rect
      x={x}
      y={y}
      width={Math.abs(width)}
      height={height}
      fill={fillColor}
      rx={4}
    />
  );
};

const FeatureImportanceChart = ({ data = [] }) => {
  if (!data.length) {
    return (
      <p className="text-gray-500 text-center py-6">
        No feature importance data available.
      </p>
    );
  }

  // Sort by absolute importance
  const sortedData = [...data]
    .sort((a, b) => Math.abs(b.importance) - Math.abs(a.importance))
    .slice(0, 15);

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold mb-4">
        Feature Importance
      </h3>

      <div className="w-full h-[420px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={sortedData}
            layout="vertical"
            margin={{ top: 5, right: 20, left: 40, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis
              dataKey="feature"
              type="category"
              width={200}
              tick={{ fontSize: 12 }}
            />
            <Tooltip
              formatter={(value) => value.toFixed(4)}
            />
            <Bar
              dataKey="importance"
              shape={<CustomBar />}
              barSize={18}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-red-500 rounded-sm"></span>
          <span>Increases Churn</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-green-500 rounded-sm"></span>
          <span>Reduces Churn</span>
        </div>
      </div>
    </div>
  );
};

export default FeatureImportanceChart;