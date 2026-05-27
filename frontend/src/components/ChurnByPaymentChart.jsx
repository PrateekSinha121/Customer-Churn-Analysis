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

const ChurnByPaymentChart = ({ data = [] }) => {
  if (!data.length) return null;

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold mb-3">
        Churn by Payment Method
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="paymentmethod" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="yes" fill="#ef4444" name="Churned" />
          <Bar dataKey="no" fill="#22c55e" name="Retained" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChurnByPaymentChart;