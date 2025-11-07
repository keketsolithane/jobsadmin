import React from 'react';
import { BellIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';

export default function Navbar({ isDark, setIsDark, onSignOut }) {
  return (
    <div className="flex items-center justify-between p-4 border-b bg-white/60 dark:bg-gray-800/60 border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold">Job Finder Admin</h1>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => setIsDark(!isDark)} className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
          {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
        </button>
        <button className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"><BellIcon className="w-5 h-5" /></button>
        <button onClick={onSignOut} className="px-3 py-1 bg-red-500 text-white rounded-md">Sign out</button>
      </div>
    </div>
  );
}
