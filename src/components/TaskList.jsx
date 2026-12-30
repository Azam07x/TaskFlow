import { TaskCard } from './TaskCard';

/**
 * Responsive grid of task cards.
 */
export function TaskList({ tasks, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="task-grid" role="list" aria-label="Task list">
      {tasks.map((task) => (
        <div key={task.id} role="listitem">
          <TaskCard
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        </div>
      ))}
    </div>
  );
}
