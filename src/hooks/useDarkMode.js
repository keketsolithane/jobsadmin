import { useEffect, useState } from 'react';

export default function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('dark');
    return stored ? JSON.parse(stored) : false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('dark', JSON.stringify(isDark));
  }, [isDark]);

  return [isDark, setIsDark];
}
