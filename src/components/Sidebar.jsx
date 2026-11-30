import {
  FiBarChart2,
  FiCheckSquare,
  FiDatabase,
  FiGrid,
  FiList,
  FiX,
} from 'react-icons/fi';
import { ThemeToggle } from './ThemeToggle';

/**
 * Responsive navigation sidebar with view switching, live task badges, and theme toggle.
 */
export function Sidebar({
  activeTab,
  onSelectTab,
  totalTasks,
  openTasksCount,
  theme,
  onToggleTheme,
  isMobileOpen,
  onCloseMobile,
}) {
  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: FiGrid,
      badge: totalTasks,
    },
    {
      id: 'tasks',
      label: 'Tasks',
      icon: FiList,
      badge: openTasksCount,
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: FiBarChart2,
      badge: null,
    },
  ];

  const handleNavClick = (tabId) => {
    onSelectTab(tabId);
    onCloseMobile();
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isMobileOpen ? 'open' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="sidebar-top">
          <div className="sidebar-brand-row">
            <div className="sidebar-brand">
              <div className="brand-logo" aria-hidden="true">
                <FiCheckSquare />
              </div>
              <div className="brand-text">
                <span className="brand-name">TaskFlow</span>
                <span className="brand-tag">Avenroo Workspace</span>
              </div>
            </div>

            <button
              type="button"
              className="sidebar-close-btn"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
            >
              <FiX />
            </button>
          </div>

          <nav className="sidebar-nav">
            <span className="nav-section-label">Workspace</span>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="nav-item-left">
                    <Icon className="nav-icon" aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== null && (
                    <span className="nav-count" aria-label={`${item.badge} items`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-footer">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <div className="sidebar-storage-note">
            <FiDatabase aria-hidden="true" />
            <span>Auto-saved to Local Storage</span>
          </div>
        </div>
      </aside>
    </>
  );
}
