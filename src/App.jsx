import { useEffect, useState } from 'react';
import { FiColumns, FiGrid } from 'react-icons/fi';
import { AnalyticsSection } from './components/AnalyticsSection';
import { ConfirmDeleteModal } from './components/ConfirmDeleteModal';
import { DashboardStats } from './components/DashboardStats';
import { EmptyState } from './components/EmptyState';
import { FilterBar } from './components/FilterBar';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { Sidebar } from './components/Sidebar';
import { TaskBoard } from './components/TaskBoard';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  STATUSES,
  calculateTaskStats,
  createSampleTasks,
  filterAndSortTasks,
  generateTaskId,
  sanitizeTasks,
} from './utils/taskHelpers';

const TASKS_STORAGE_KEY = 'avenroo_tasks_v1';
const THEME_STORAGE_KEY = 'avenroo_theme_v1';

function getPreferredTheme() {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}

function validateTheme(value) {
  return value === 'dark' || value === 'light' ? value : 'light';
}

/**
 * Root application component coordinating task persistence, filtering,
 * dashboard statistics, analytics, theme preference, and modals.
 */
export default function App() {
  const [tasks, setTasks] = useLocalStorage(TASKS_STORAGE_KEY, [], sanitizeTasks);
  const [theme, setTheme] = useLocalStorage(
    THEME_STORAGE_KEY,
    getPreferredTheme,
    validateTheme
  );

  const [activeTab, setActiveTab] = useState('dashboard');
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync theme attribute on root HTML element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const stats = calculateTaskStats(tasks);
  const openTasksCount = stats.pending + stats.inProgress;
  const completionRate =
    stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  const visibleTasks = filterAndSortTasks(tasks, {
    searchQuery,
    statusFilter,
    priorityFilter,
    sortBy,
  });

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'All' ||
    priorityFilter !== 'All';

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenAddModal = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleCloseTaskModal = () => {
    setIsTaskModalOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = (formData) => {
    const now = new Date().toISOString();

    if (editingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id
            ? {
                ...task,
                ...formData,
                updatedAt: now,
              }
            : task
        )
      );
    } else {
      const newTask = {
        id: generateTaskId(),
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        status: formData.status,
        dueDate: formData.dueDate,
        createdAt: now,
        updatedAt: now,
      };
      setTasks((prev) => [newTask, ...prev]);
    }

    handleCloseTaskModal();
  };

  const handleStatusChange = (taskId, newStatus) => {
    if (!STATUSES.includes(newStatus)) return;
    const now = new Date().toISOString();

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId && task.status !== newStatus
          ? { ...task, status: newStatus, updatedAt: now }
          : task
      )
    );
  };

  const handleConfirmDelete = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
    setTaskToDelete(null);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setPriorityFilter('All');
    setSortBy('newest');
  };

  const handleLoadSampleTasks = () => {
    setTasks((prev) => (prev.length === 0 ? createSampleTasks() : prev));
  };

  const renderTaskWorkspace = () => (
    <section className="workspace-section" aria-label="Task management workspace">
      <div className="controls-panel">
        <div className="controls-top-row">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          <div className="view-switcher" role="group" aria-label="Task layout view">
            <button
              type="button"
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
            >
              <FiGrid aria-hidden="true" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === 'board' ? 'active' : ''}`}
              onClick={() => setViewMode('board')}
              aria-pressed={viewMode === 'board'}
            >
              <FiColumns aria-hidden="true" />
              <span>Board</span>
            </button>
          </div>
        </div>

        <FilterBar
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
        />
      </div>

      {tasks.length > 0 && (
        <div className="results-summary">
          <span>
            Showing <strong>{visibleTasks.length}</strong> of{' '}
            <strong>{tasks.length}</strong>{' '}
            {tasks.length === 1 ? 'task' : 'tasks'}
          </span>
          {viewMode === 'board' && (
            <span>Tip: Drag and drop task cards across columns to update status.</span>
          )}
        </div>
      )}

      {visibleTasks.length === 0 ? (
        <EmptyState
          hasAnyTasks={tasks.length > 0}
          onOpenAddModal={handleOpenAddModal}
          onResetFilters={handleResetFilters}
          onLoadSampleTasks={handleLoadSampleTasks}
        />
      ) : viewMode === 'board' ? (
        <TaskBoard
          tasks={visibleTasks}
          onEdit={handleOpenEditModal}
          onDelete={setTaskToDelete}
          onStatusChange={handleStatusChange}
        />
      ) : (
        <TaskList
          tasks={visibleTasks}
          onEdit={handleOpenEditModal}
          onDelete={setTaskToDelete}
          onStatusChange={handleStatusChange}
        />
      )}
    </section>
  );

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        totalTasks={stats.total}
        openTasksCount={openTasksCount}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <main className="main-content">
        <div className="main-container">
          <Header
            activeTab={activeTab}
            onOpenAddModal={handleOpenAddModal}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
            theme={theme}
            onToggleTheme={handleToggleTheme}
          />

          {activeTab === 'dashboard' && (
            <>
              <DashboardStats stats={stats} />

              <section
                className="progress-snapshot"
                aria-label="Completion progress summary"
              >
                <div className="progress-snapshot-info">
                  <span className="progress-snapshot-title">
                    Overall Completion
                  </span>
                  <span className="progress-snapshot-sub">
                    {stats.completed} of {stats.total} tasks completed
                  </span>
                </div>
                <div className="progress-track-wrap">
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${
                        completionRate === 100 && stats.total > 0
                          ? 'progress-fill--success'
                          : ''
                      }`}
                      style={{ width: `${completionRate}%` }}
                    />
                  </div>
                  <span className="progress-percent">{completionRate}%</span>
                </div>
              </section>

              {renderTaskWorkspace()}
            </>
          )}

          {activeTab === 'tasks' && renderTaskWorkspace()}

          {activeTab === 'analytics' && (
            <>
              <DashboardStats stats={stats} />
              <AnalyticsSection tasks={tasks} />
            </>
          )}
        </div>
      </main>

      {isTaskModalOpen && (
        <TaskForm
          key={editingTask ? editingTask.id : 'new-task'}
          editingTask={editingTask}
          onSubmit={handleSaveTask}
          onClose={handleCloseTaskModal}
        />
      )}

      {taskToDelete && (
        <ConfirmDeleteModal
          task={taskToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setTaskToDelete(null)}
        />
      )}
    </div>
  );
}
