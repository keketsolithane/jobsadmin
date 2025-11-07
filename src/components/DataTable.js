import React from 'react';

export default function DataTable({ columns, data, actions }) {
  return (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
      <table className="min-w-full divide-y">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            {columns.map((c) => (
              <th key={c.accessor} className="px-4 py-2 text-left text-sm font-medium text-gray-600 dark:text-gray-200">{c.header}</th>
            ))}
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {data.map((row) => (
            <tr key={row.id} className="hover:bg-gray-100 dark:hover:bg-gray-700">
              {columns.map((c) => <td key={c.accessor} className="px-4 py-3 text-sm">{c.cell ? c.cell(row) : row[c.accessor]}</td>)}
              <td className="px-4 py-3 text-sm space-x-2">{actions(row)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
