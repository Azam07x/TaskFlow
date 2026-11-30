import { FiMoon, FiSun } from 'react-icons/fi';

/**
 * Toggle button for switching between Light and Dark themes.
 * Supports full sidebar layout and compact header icon layout.
 */
export function ThemeToggle({ theme, onToggle, compact = false }) {
  const isDark = theme === 'dark';
  const label = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';

  if (compact) {
    return (
      <button
        type="button"
        className="theme-toggle theme-toggle--compact"
        onClick={onToggle}
        aria-label={label}
        title={label}
      >
        {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
      </button>
    );
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={label}
    >
      <span className="theme-toggle-left">
        {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
        <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
      </span>
      <span className="theme-pill">{isDark ? 'Dark' : 'Light'}</span>
    </button>
  );
}
