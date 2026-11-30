import { useEffect } from 'react';
import { FiTrash2, FiX } from 'react-icons/fi';

/**
 * Custom confirmation modal before permanently deleting a task.
 */
export function ConfirmDeleteModal({ task, onConfirm, onCancel }) {
  useEffect(() => {
    if (!task) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [task, onCancel]);

  if (!task) {
    return null;
  }

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        className="modal-card modal-card--sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
      >
        <div className="modal-header">
          <h2 id="delete-modal-title" className="modal-title">
            Delete Task
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onCancel}
            aria-label="Cancel deletion"
          >
            <FiX aria-hidden="true" />
          </button>
        </div>

        <div className="confirm-body">
          <p>
            Are you sure you want to permanently remove this task? This action
            cannot be undone.
          </p>
          <div className="confirm-task-preview">{task.title}</div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onConfirm(task.id)}
          >
            <FiTrash2 aria-hidden="true" />
            <span>Delete Task</span>
          </button>
        </div>
      </div>
    </div>
  );
}
