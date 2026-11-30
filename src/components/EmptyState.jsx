import { FiClipboard, FiPlus, FiRotateCcw, FiSearch } from 'react-icons/fi';

/**
 * Contextual empty state for either zero tasks or zero search/filter matches.
 */
export function EmptyState({
  hasAnyTasks,
  onOpenAddModal,
  onResetFilters,
  onLoadSampleTasks,
}) {
  if (hasAnyTasks) {
    return (
      <div className="empty-state" role="status">
        <div className="empty-state-icon" aria-hidden="true">
          <FiSearch />
        </div>
        <h2 className="empty-state-title">No matching tasks found</h2>
        <p className="empty-state-text">
          No tasks match your current search query or selected filters. Try adjusting
          your keywords or resetting the filters.
        </p>
        <div className="empty-state-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onResetFilters}
          >
            <FiRotateCcw aria-hidden="true" />
            <span>Clear Search &amp; Filters</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onOpenAddModal}
          >
            <FiPlus aria-hidden="true" />
            <span>Add New Task</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="empty-state" role="status">
      <div className="empty-state-icon" aria-hidden="true">
        <FiClipboard />
      </div>
      <h2 className="empty-state-title">Your task workspace is empty</h2>
      <p className="empty-state-text">
        Start organizing your work by creating your first task, or load a few
        sample tasks to explore the dashboard features right away.
      </p>
      <div className="empty-state-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onOpenAddModal}
        >
          <FiPlus aria-hidden="true" />
          <span>Create First Task</span>
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onLoadSampleTasks}
        >
          <span>Load Sample Tasks</span>
        </button>
      </div>
    </div>
  );
}
