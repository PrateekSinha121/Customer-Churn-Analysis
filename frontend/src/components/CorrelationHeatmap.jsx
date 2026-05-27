import React from "react";

// Function to determine color based on correlation value
const getColor = (value) => {
  if (value >= 0.75) return "#b91c1c"; // strong positive
  if (value >= 0.4) return "#ef4444";  // moderate positive
  if (value >= 0.1) return "#fca5a5";  // weak positive
  if (value > -0.1) return "#e5e7eb";  // neutral
  if (value > -0.4) return "#93c5fd";  // weak negative
  if (value > -0.75) return "#3b82f6"; // moderate negative
  return "#1e3a8a";                    // strong negative
};

const CorrelationHeatmap = ({ data }) => {
  if (!data || !data.labels || !data.matrix) {
    return (
      <div className="text-center text-gray-500 py-6">
        No correlation data available.
      </div>
    );
  }

  const { labels, matrix } = data;

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold mb-4">
        Correlation Heatmap
      </h3>

      <div className="overflow-auto">
        <table className="border-collapse">
          <thead>
            <tr>
              <th className="p-2"></th>
              {labels.map((label, index) => (
                <th
                  key={index}
                  className="p-2 text-xs font-semibold text-gray-600 rotate-[-45deg] whitespace-nowrap"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <th className="p-2 text-xs font-semibold text-gray-700 text-right pr-3">
                  {labels[rowIndex]}
                </th>
                {row.map((value, colIndex) => (
                  <td
                    key={colIndex}
                    className="w-12 h-12 text-center text-xs font-semibold text-gray-800"
                    style={{
                      backgroundColor: getColor(value),
                    }}
                    title={`${labels[rowIndex]} vs ${labels[colIndex]}: ${value}`}
                  >
                    {value.toFixed(2)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-4 text-xs">
        <LegendItem color="#b91c1c" label="Strong +" />
        <LegendItem color="#ef4444" label="Moderate +" />
        <LegendItem color="#fca5a5" label="Weak +" />
        <LegendItem color="#e5e7eb" label="Neutral" />
        <LegendItem color="#93c5fd" label="Weak −" />
        <LegendItem color="#3b82f6" label="Moderate −" />
        <LegendItem color="#1e3a8a" label="Strong −" />
      </div>
    </div>
  );
};

const LegendItem = ({ color, label }) => (
  <div className="flex items-center gap-1">
    <span
      className="w-4 h-4 rounded-sm"
      style={{ backgroundColor: color }}
    ></span>
    <span>{label}</span>
  </div>
);

export default CorrelationHeatmap;