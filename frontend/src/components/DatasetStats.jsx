const DatasetStats = ({ preview }) => {
  if (!preview) return null;

  const { columns, rows, total_rows, total_columns, dataset_id } = preview;

  // Identify numeric and categorical columns
  const sampleRow = rows[0] || {};
  const numericColumns = columns.filter(
    (col) => typeof sampleRow[col] === "number"
  );
  const categoricalColumns = columns.length - numericColumns.length;

  // Count missing values
  let missingValues = 0;
  rows.forEach((row) => {
    columns.forEach((col) => {
      if (row[col] === null || row[col] === "") {
        missingValues++;
      }
    });
  });

  const cards = [
    { title: "Dataset ID", value: dataset_id, color: "bg-blue-500" },
    { title: "Total Rows", value: total_rows, color: "bg-green-500" },
    { title: "Total Columns", value: total_columns, color: "bg-purple-500" },
    { title: "Numeric Columns", value: numericColumns.length, color: "bg-indigo-500" },
    { title: "Categorical Columns", value: categoricalColumns, color: "bg-yellow-500" },
    { title: "Missing Values", value: missingValues, color: "bg-red-500" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`text-white rounded-xl shadow-md p-4 ${card.color}`}
        >
          <h3 className="text-sm font-medium">{card.title}</h3>
          <p className="text-2xl font-bold">{card.value}</p>
        </div>
      ))}
    </div>
  );
};

export default DatasetStats;