import StatCard from "./StatCard";

/**
 * Utility function to format numbers safely.
 */
const formatNumber = (value, options = {}) => {
  if (value === null || value === undefined || isNaN(value)) {
    return "-";
  }
  return new Intl.NumberFormat("en-US", options).format(value);
};

/**
 * KPI Cards Component
 * Displays key performance indicators in a responsive grid.
 */
const KPICards = ({ kpis }) => {
  if (!kpis) return null;

  const kpiList = [
    {
      title: "Total Customers",
      value: formatNumber(kpis.total_customers),
      color: "bg-blue-500",
    },
    {
      title: "Churn Rate",
      value:
        kpis.churn_rate !== undefined
          ? `${kpis.churn_rate}%`
          : "-",
      color: "bg-red-500",
    },
    {
      title: "Active Customers",
      value: formatNumber(kpis.active_customers),
      color: "bg-green-500",
    },
    {
      title: "Monthly Revenue",
      value: `$${formatNumber(kpis.monthly_revenue)}`,
      color: "bg-indigo-500",
    },
    {
      title: "Average Tenure",
      value: formatNumber(kpis.average_tenure),
      color: "bg-purple-500",
    },
    {
      title: "Predicted Churners",
      value: formatNumber(kpis.predicted_churners),
      color: "bg-orange-500",
    },
  ];

  return (
    <section className="mb-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpiList.map((kpi) => (
          <StatCard
            key={kpi.title}
            title={kpi.title}
            value={kpi.value}
            color={kpi.color}
          />
        ))}
      </div>
    </section>
  );
};

export default KPICards;