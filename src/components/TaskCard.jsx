import { useState } from 'react';
import {
  FiAlertCircle,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiEdit2,
  FiFlag,
  FiLoader,
  FiTrash2,
} from 'react-icons/fi';
import {
  STATUSES,
  formatDisplayDate,
  getDueDateMeta,
} from '../utils/taskHelpers';

const PRIORITY_ICONS = {
  High: FiAlertCircle,
  Medium: FiFlag,
  Low: FiFlag,
};

const STATUS_ICONS = {
  Pending: FiClock,
  'In Progress': FiLoader,
  Completed: FiCheckCircle,
};

function getSlug(value) {
  return value.toLowerCase().replace(/\s+/g, '-');
}

/**
 * Displays an individual task with priority & status badges, due date metadata,
 * quick status switcher, edit/delete actions, and optional drag-and-drop support.
 */
export function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
  draggable = false,
}) {
  const [isDragging, setIsDragging] = useState(false);

  const PriorityIcon = PRIORITY_ICONS[task.priority] || FiFlag;
  const StatusIcon = STATUS_ICONS[task.status] || FiClock;
  const dueMeta = getDueDateMeta(task.dueDate, task.status);
  const isCompleted = task.status === 'Completed';

  const handleDragStart = (event) => {
    if (!draggable) return;
    setIsDragging(true);
    event.dataTransfer.setData('text/plain', task.id);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return (
    <article
      className={`task-card ${isCompleted ? 'task-card--completed' : ''} ${
        isDragging ? 'task-card--dragging' : ''
      }`}
      draggable={draggable}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="task-card-top">
        <div className="task-card-header">
          <div className="task-badges">
            <span
              className={`badge badge-priority--${getSlug(task.priority)}`}
              title={`Priority: ${task.priority}`}
            >
              <PriorityIcon aria-hidden="true" />
              <span>{task.priority}</span>
            </span>

            <span
              className={`badge badge-status--${getSlug(task.status)}`}
              title={`Status: ${task.status}`}
            >
              <StatusIcon aria-hidden="true" />
              <span>{task.status}</span>
            </span>
          </div>

          <div className="task-card-actions-top">
            <button
              type="button"
              className="icon-action-btn"
              onClick={() => onEdit(task)}
              aria-label={`Edit task "${task.title}"`}
              title="Edit task"
            >
              <FiEdit2 aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-action-btn icon-action-btn--danger"
              onClick={() => onDelete(task)}
              aria-label={`Delete task "${task.title}"`}
              title="Delete task"
            >
              <FiTrash2 aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="task-card-body" style={{ marginTop: '12px' }}>
          <h3 className={`task-title ${isCompleted ? 'task-title--done' : ''}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="task-description" title={task.description}>
              {task.description}
            </p>
          )}
        </div>
      </div>

      <div className="task-card-footer">
        {task.dueDate ? (
          <div className={`due-date-chip due-date-chip--${dueMeta.state}`}>
            <FiCalendar aria-hidden="true" />
            <span>{formatDisplayDate(task.dueDate)}</span>
            {dueMeta.label && dueMeta.state !== 'completed' && (
              <span className="due-state-tag">{dueMeta.label}</span>
            )}
          </div>
        ) : (
          <div className="due-date-chip">
            <FiCalendar aria-hidden="true" />
            <span>No due date</span>
          </div>
        )}

        <label className="sr-only" htmlFor={`status-${task.id}`}>
          Change status for {task.title}
        </label>
        <select
          id={`status-${task.id}`}
          className="quick-status-select"
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}
