import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

/**
 * ChurnByContractChart Component
 * Displays churn vs. retention distribution across contract types.
 */
const ChurnByContractChart = ({ data = [] }) => {
  // Display message when no data is available
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-4 h-[320px] flex items-center justify-center">
        <p className="text-sm text-gray-500">
          No contract data available.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 w-full h-[320px]">
      {/* Chart Title */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Churn by Contract
      </h3>

      {/* Responsive Chart */}
      <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="85%">
        <BarChart
          data={data}
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          
          <XAxis
            dataKey="contract"
            tick={{ fontSize: 12 }}
            axisLine={{ stroke: "#9ca3af" }}
            tickLine={false}
          />

          <YAxis
            tick={{ fontSize: 12 }}
            axisLine={{ stroke: "#9ca3af" }}
            tickLine={false}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
              fontSize: "12px",
            }}
          />

          <Legend
            wrapperStyle={{ fontSize: "12px" }}
            iconType="circle"
          />

          <Bar
            dataKey="yes"
            name="Churned"
            fill="#ef4444"
            radius={[4, 4, 0, 0]}
          />

          <Bar
            dataKey="no"
            name="Retained"
            fill="#22c55e"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChurnByContractChart;