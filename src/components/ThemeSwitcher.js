'use client';

import { useTheme } from './ThemeProvider';

export default function ThemeSwitcher() {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) return <div className="theme-switcher-placeholder" style={{ width: '84px' }}></div>;

  return (
    <button 
      onClick={toggleTheme}
      className="theme-switcher"
      title="Switch between light and dark"
      aria-label="Switch between light and dark"
      style={{
        background: theme === 'diary' ? 'var(--primary-light)' : 'var(--bg-elevated)',
        color: 'var(--text-primary)',
        border: '1px solid var(--border-default)',
        padding: '0.25rem 0.75rem',
        borderRadius: '9999px',
        fontFamily: 'var(--font-display)',
        fontSize: '0.875rem',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        whiteSpace: 'nowrap',
      }}
    >
      {theme === 'diary' ? '☀️ Light' : '🌙 Dark'}
    </button>
  );
}
