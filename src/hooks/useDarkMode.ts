// ─────────────────────────────────────────────────────────────
// src/hooks/useDarkMode.ts
//
// Manages dark/light mode and persists the choice in localStorage
// so it survives page reloads.
//
// HOW IT WORKS:
//   - Reads saved preference from localStorage on first load.
//   - Falls back to the OS preference (prefers-color-scheme).
//   - Adds/removes the 'dark' class on <html> which Tailwind reads.
// ─────────────────────────────────────────────────────────────

import { useState, useEffect } from 'react';

type Theme = 'dark' | 'light';

function getInitialTheme(): Theme {
  // 1. Check localStorage
  const saved = localStorage.getItem('theme') as Theme | null;
  if (saved) return saved;
  // 2. Fall back to OS preference
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useDarkMode(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggle = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  return [theme, toggle];
}
