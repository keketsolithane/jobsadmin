import React from 'react';

export default function Dashboard() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">Users</div>
        <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">Jobs</div>
        <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">Applications</div>
      </div>
    </div>
  );
}
