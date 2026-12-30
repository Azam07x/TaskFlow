import { useState } from 'react';
import { FiCheckCircle, FiClock, FiLoader } from 'react-icons/fi';
import { STATUSES } from '../utils/taskHelpers';
import { TaskCard } from './TaskCard';

const COLUMN_ICONS = {
  Pending: FiClock,
  'In Progress': FiLoader,
  Completed: FiCheckCircle,
};

/**
 * Bonus Kanban Board view supporting native HTML5 drag-and-drop between status columns.
 */
export function TaskBoard({ tasks, onEdit, onDelete, onStatusChange }) {
  const [dragOverStatus, setDragOverStatus] = useState(null);

  const handleDragOver = (event, status) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    if (dragOverStatus !== status) {
      setDragOverStatus(status);
    }
  };

  const handleDragLeave = (status) => {
    if (dragOverStatus === status) {
      setDragOverStatus(null);
    }
  };

  const handleDrop = (event, targetStatus) => {
    event.preventDefault();
    setDragOverStatus(null);
    const taskId = event.dataTransfer.getData('text/plain');
    if (taskId) {
      onStatusChange(taskId, targetStatus);
    }
  };

  return (
    <div className="board-grid" aria-label="Kanban task board">
      {STATUSES.map((status) => {
        const columnTasks = tasks.filter((task) => task.status === status);
        const ColumnIcon = COLUMN_ICONS[status];
        const isDragOver = dragOverStatus === status;

        return (
          <section
            key={status}
            className={`board-column ${isDragOver ? 'board-column--drag-over' : ''}`}
            onDragOver={(e) => handleDragOver(e, status)}
            onDragLeave={() => handleDragLeave(status)}
            onDrop={(e) => handleDrop(e, status)}
            aria-label={`${status} column`}
          >
            <header className="board-column-header">
              <h2 className="board-column-title">
                <ColumnIcon aria-hidden="true" />
                <span>{status}</span>
              </h2>
              <span className="board-column-count">{columnTasks.length}</span>
            </header>

            <div className="board-column-list">
              {columnTasks.length === 0 ? (
                <div className="board-empty-hint">
                  Drop a task here or move one to {status}.
                </div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                    draggable
                  />
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
