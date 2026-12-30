import { FiRotateCcw } from 'react-icons/fi';
import { PRIORITIES, SORT_OPTIONS, STATUSES } from '../utils/taskHelpers';

/**
 * Filter and sort controls for Status, Priority, and Sort order.
 */
export function FilterBar({
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onResetFilters,
}) {
  const statusTabs = ['All', ...STATUSES];

  return (
    <div className="filter-bar">
      <div className="filter-tabs" role="group" aria-label="Filter tasks by status">
        {statusTabs.map((status) => {
          const isActive = statusFilter === status;
          const label = status === 'All' ? 'All Tasks' : status;
          return (
            <button
              key={status}
              type="button"
              className={`filter-pill ${isActive ? 'active' : ''}`}
              onClick={() => onStatusChange(status)}
              aria-pressed={isActive}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="filter-selects">
        <div className="select-group">
          <label htmlFor="priority-filter" className="select-label">
            Priority
          </label>
          <select
            id="priority-filter"
            className="control-select"
            value={priorityFilter}
            onChange={(e) => onPriorityChange(e.target.value)}
          >
            <option value="All">All Priorities</option>
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>

        <div className="select-group">
          <label htmlFor="sort-select" className="select-label">
            Sort
          </label>
          <select
            id="sort-select"
            className="control-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onResetFilters}
          >
            <FiRotateCcw aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>
    </div>
  );
}
