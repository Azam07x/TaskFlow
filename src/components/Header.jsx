import { FiMenu, FiPlus } from 'react-icons/fi';
import { ThemeToggle } from './ThemeToggle';

const VIEW_HEADERS = {
  dashboard: {
    title: 'Task Management Dashboard',
    subtitle: 'Track priorities, monitor progress, and organize your daily deliverables.',
  },
  tasks: {
    title: 'All Tasks',
    subtitle: 'Search, filter, sort, and manage every task in one workspace.',
  },
  analytics: {
    title: 'Productivity Analytics',
    subtitle: 'Real-time breakdown of completion rates, priorities, and upcoming deadlines.',
  },
};

/**
 * Top workspace header with mobile drawer toggle, contextual title, theme button, and Add Task CTA.
 */
export function Header({
  activeTab,
  onOpenAddModal,
  onOpenMobileMenu,
  theme,
  onToggleTheme,
}) {
  const { title, subtitle } = VIEW_HEADERS[activeTab] || VIEW_HEADERS.dashboard;

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <FiMenu aria-hidden="true" />
        </button>

        <div className="header-title-group">
          <h1 className="header-title">{title}</h1>
          <p className="header-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="header-actions">
        <div className="header-theme-mobile">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={onOpenAddModal}
        >
          <FiPlus aria-hidden="true" />
          <span>Add Task</span>
        </button>
      </div>
    </header>
  );
}
