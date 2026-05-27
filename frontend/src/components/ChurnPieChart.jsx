import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#ef4444", "#22c55e"];

const ChurnPieChart = ({ churn, noChurn }) => {
  const data = [
    { name: "Churn", value: churn },
    { name: "No Churn", value: noChurn },
  ];

  return (
    <div className ="w-full h-{280px]">
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          outerRadius={90}
          label
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
    </div>
  );
};

export default ChurnPieChart;