import { useMemo, useState, useEffect } from "react";

const DatasetTable = ({ preview }) => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const columns = preview?.columns || [];
  const rows = preview?.rows || [];

  // Memoized filtering
  const filteredRows = useMemo(() => {
    if (!rows.length) return [];

    return rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(debouncedSearch.toLowerCase())
      )
    );
  }, [rows, debouncedSearch]);

  // Empty state
  if (!rows.length) {
    return (
      <div className="bg-white shadow-sm rounded-lg p-6 text-center text-gray-500">
        No dataset preview available.
      </div>
    );
  }

  return (
    <div className="bg-white shadow-sm rounded-lg p-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-3 gap-2">
        <h3 className="text-sm font-semibold text-gray-800">
          Dataset Preview
        </h3>
        <input
          type="text"
          placeholder="Search in dataset..."
          className="w-full sm:w-64 border border-gray-300 px-3 py-1.5 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="overflow-auto max-h-[420px] border border-gray-200 rounded-md">
        <table className="min-w-full text-xs border-collapse">
          <thead className="bg-gray-100 sticky top-0 z-10">
            <tr>
              {columns.map((col, index) => (
                <th
                  key={index}
                  className="px-3 py-2 text-left font-semibold text-gray-700 border-b whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredRows.length > 0 ? (
              filteredRows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-gray-50 transition-colors"
                >
                  {columns.map((col, colIndex) => (
                    <td
                      key={colIndex}
                      className="px-3 py-2 border-b text-gray-700 whitespace-nowrap max-w-[180px] truncate"
                      title={row[col] ?? "-"}
                    >
                      {row[col] ?? "-"}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center py-4 text-gray-500"
                >
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
        <span>
          Showing <strong>{filteredRows.length}</strong> of{" "}
          <strong>{rows.length}</strong> rows
        </span>
        {search && (
          <button
            onClick={() => setSearch("")}
            className="text-blue-600 hover:underline"
          >
            Clear Search
          </button>
        )}
      </div>
    </div>
  );
};

export default DatasetTable;