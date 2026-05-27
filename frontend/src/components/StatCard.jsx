const StatCard = ({ title, value, color }) => {
  return (
    <div className={`rounded-lg shadow-sm p-4 text-white ${color}`}>
      <p className="text-xs font-medium uppercase tracking-wide opacity-90">
        {title}
      </p>
      <h3 className="text-xl font-semibold mt-1">{value}</h3>
    </div>
  );
};

export default StatCard;