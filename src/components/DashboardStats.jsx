import {
  FiCheckCircle,
  FiClock,
  FiLayers,
  FiLoader,
} from 'react-icons/fi';
import { StatCard } from './StatCard';

/**
 * Displays the four mandatory dashboard statistics cards computed dynamically from task data.
 */
export function DashboardStats({ stats }) {
  const completionRate =
    stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  const cards = [
    {
      label: 'Total Tasks',
      count: stats.total,
      caption: stats.total === 1 ? '1 task tracked' : `${stats.total} tasks tracked`,
      icon: FiLayers,
      variant: 'total',
    },
    {
      label: 'Pending Tasks',
      count: stats.pending,
      caption: 'Waiting to start',
      icon: FiClock,
      variant: 'pending',
    },
    {
      label: 'In Progress Tasks',
      count: stats.inProgress,
      caption: 'Currently active',
      icon: FiLoader,
      variant: 'progress',
    },
    {
      label: 'Completed Tasks',
      count: stats.completed,
      caption: `${completionRate}% completion rate`,
      icon: FiCheckCircle,
      variant: 'completed',
    },
  ];

  return (
    <section aria-label="Task statistics">
      <div className="stats-grid">
        {cards.map((card) => (
          <StatCard
            key={card.label}
            label={card.label}
            count={card.count}
            caption={card.caption}
            icon={card.icon}
            variant={card.variant}
          />
        ))}
      </div>
    </section>
  );
}
