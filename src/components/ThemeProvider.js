'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('diary'); // 'diary' = light, 'heist' = dark
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('uc-theme');
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('heist');
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    if (theme === 'heist') {
      document.body.classList.add('theme-heist');
      document.body.classList.remove('theme-diary', 'notebook-paper');
    } else {
      document.body.classList.add('theme-diary', 'notebook-paper');
      document.body.classList.remove('theme-heist');
    }
  }, [theme, mounted]);

  // Only a choice the visitor made is remembered; until then the device's setting decides.
  const toggleTheme = () => {
    const next = theme === 'diary' ? 'heist' : 'diary';
    localStorage.setItem('uc-theme', next);
    setTheme(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
