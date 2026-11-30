import { useEffect, useRef, useState } from 'react';
import { FiSave, FiX } from 'react-icons/fi';
import { PRIORITIES, STATUSES, validateTaskForm } from '../utils/taskHelpers';

function getInitialValues(editingTask) {
  if (editingTask) {
    return {
      title: editingTask.title || '',
      description: editingTask.description || '',
      priority: editingTask.priority || 'Medium',
      status: editingTask.status || 'Pending',
      dueDate: editingTask.dueDate || '',
    };
  }
  return {
    title: '',
    description: '',
    priority: 'Medium',
    status: 'Pending',
    dueDate: '',
  };
}

/**
 * Accessible modal form for creating a new task or editing an existing task.
 * Mounted conditionally by parent with a key so form state initializes cleanly.
 */
export function TaskForm({ editingTask, onSubmit, onClose }) {
  const [formValues, setFormValues] = useState(() => getInitialValues(editingTask));
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const titleInputRef = useRef(null);

  const isEditMode = Boolean(editingTask);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      titleInputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleFieldChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateTaskForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      onSubmit({
        title: formValues.title.trim(),
        description: formValues.description.trim(),
        priority: formValues.priority,
        status: formValues.status,
        dueDate: formValues.dueDate,
      });
      setFormValues(getInitialValues(null));
      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
      >
        <div className="modal-header">
          <h2 id="task-modal-title" className="modal-title">
            {isEditMode ? 'Edit Task' : 'Add New Task'}
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close task form"
          >
            <FiX aria-hidden="true" />
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="task-title-input" className="form-label">
              Task Title<span className="required-mark">*</span>
            </label>
            <input
              ref={titleInputRef}
              id="task-title-input"
              type="text"
              maxLength={120}
              className={`form-control ${errors.title ? 'form-control--error' : ''}`}
              placeholder="e.g., Prepare sprint review slides"
              value={formValues.title}
              onChange={(e) => handleFieldChange('title', e.target.value)}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'task-title-error' : undefined}
              required
            />
            {errors.title && (
              <span id="task-title-error" className="form-error" role="alert">
                {errors.title}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="task-desc-input" className="form-label">
              Description
            </label>
            <textarea
              id="task-desc-input"
              maxLength={600}
              className={`form-control form-textarea ${
                errors.description ? 'form-control--error' : ''
              }`}
              placeholder="Add helpful context, acceptance criteria, or notes (optional)"
              value={formValues.description}
              onChange={(e) => handleFieldChange('description', e.target.value)}
            />
            <div className="form-hint-row">
              <span>Optional details</span>
              <span>{formValues.description.length}/600</span>
            </div>
            {errors.description && (
              <span className="form-error" role="alert">
                {errors.description}
              </span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="task-priority-select" className="form-label">
                Priority
              </label>
              <select
                id="task-priority-select"
                className="form-control"
                value={formValues.priority}
                onChange={(e) => handleFieldChange('priority', e.target.value)}
              >
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="task-status-select" className="form-label">
                Status
              </label>
              <select
                id="task-status-select"
                className="form-control"
                value={formValues.status}
                onChange={(e) => handleFieldChange('status', e.target.value)}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="task-due-input" className="form-label">
              Due Date
            </label>
            <input
              id="task-due-input"
              type="date"
              className={`form-control ${errors.dueDate ? 'form-control--error' : ''}`}
              value={formValues.dueDate}
              onChange={(e) => handleFieldChange('dueDate', e.target.value)}
            />
            {errors.dueDate && (
              <span className="form-error" role="alert">
                {errors.dueDate}
              </span>
            )}
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              <FiSave aria-hidden="true" />
              <span>{isEditMode ? 'Save Changes' : 'Add Task'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
