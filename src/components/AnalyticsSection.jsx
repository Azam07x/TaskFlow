import { calculateAnalytics } from '../utils/taskHelpers';

function getPercent(part, total) {
  if (total === 0) return 0;
  return Math.round((part / total) * 100);
}

/**
 * Bonus Analytics view displaying real-time completion metrics,
 * status distribution, priority breakdown, and deadline health.
 */
export function AnalyticsSection({ tasks }) {
  const analytics = calculateAnalytics(tasks);
  const { total, completionRate, stats, priorityCounts } = analytics;

  const statusRows = [
    {
      label: 'Pending',
      count: stats.pending,
      pct: getPercent(stats.pending, total),
      fillClass: 'fill-pending',
    },
    {
      label: 'In Progress',
      count: stats.inProgress,
      pct: getPercent(stats.inProgress, total),
      fillClass: 'fill-progress',
    },
    {
      label: 'Completed',
      count: stats.completed,
      pct: getPercent(stats.completed, total),
      fillClass: 'fill-completed',
    },
  ];

  const priorityRows = [
    {
      label: 'High Priority',
      count: priorityCounts.High,
      pct: getPercent(priorityCounts.High, total),
      fillClass: 'fill-high',
    },
    {
      label: 'Medium Priority',
      count: priorityCounts.Medium,
      pct: getPercent(priorityCounts.Medium, total),
      fillClass: 'fill-medium',
    },
    {
      label: 'Low Priority',
      count: priorityCounts.Low,
      pct: getPercent(priorityCounts.Low, total),
      fillClass: 'fill-low',
    },
  ];

  return (
    <section className="analytics-grid" aria-label="Task analytics">
      <article className="analytics-card analytics-card--full">
        <div className="analytics-card-header">
          <div>
            <h2 className="analytics-card-title">Overall Completion Progress</h2>
            <p className="analytics-card-subtitle">
              {stats.completed} of {total} total tasks completed
            </p>
          </div>
          <span className="analytics-highlight">{completionRate}%</span>
        </div>

        <div className="progress-track" aria-label={`Completion progress ${completionRate}%`}>
          <div
            className={`progress-fill ${
              completionRate === 100 && total > 0 ? 'progress-fill--success' : ''
            }`}
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </article>

      <article className="analytics-card">
        <div className="analytics-card-header">
          <div>
            <h2 className="analytics-card-title">Status Breakdown</h2>
            <p className="analytics-card-subtitle">Current workflow distribution</p>
          </div>
        </div>

        <div className="breakdown-list">
          {statusRows.map((row) => (
            <div key={row.label} className="breakdown-item">
              <div className="breakdown-row">
                <span>{row.label}</span>
                <strong>
                  {row.count} ({row.pct}%)
                </strong>
              </div>
              <div className="breakdown-bar-bg">
                <div
                  className={`breakdown-bar-fill ${row.fillClass}`}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </article>

      <article className="analytics-card">
        <div className="analytics-card-header">
          <div>
            <h2 className="analytics-card-title">Priority Distribution</h2>
            <p className="analytics-card-subtitle">Workload by urgency level</p>
          </div>
        </div>

        <div className="breakdown-list">
          {priorityRows.map((row) => (
            <div key={row.label} className="breakdown-item">
              <div className="breakdown-row">
                <span>{row.label}</span>
                <strong>
                  {row.count} ({row.pct}%)
                </strong>
              </div>
              <div className="breakdown-bar-bg">
                <div
                  className={`breakdown-bar-fill ${row.fillClass}`}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </article>

      <article className="analytics-card analytics-card--full">
        <div className="analytics-card-header">
          <div>
            <h2 className="analytics-card-title">Schedule &amp; Due Date Health</h2>
            <p className="analytics-card-subtitle">
              Active tasks categorized by due date relative to today
            </p>
          </div>
        </div>

        <div className="deadline-summary-grid">
          <div className="deadline-box">
            <span className="deadline-box-value" style={{ color: 'var(--color-high)' }}>
              {analytics.overdueCount}
            </span>
            <span className="deadline-box-label">Overdue Tasks</span>
          </div>
          <div className="deadline-box">
            <span className="deadline-box-value" style={{ color: 'var(--color-pending)' }}>
              {analytics.dueTodayCount}
            </span>
            <span className="deadline-box-label">Due Today</span>
          </div>
          <div className="deadline-box">
            <span className="deadline-box-value" style={{ color: 'var(--color-progress)' }}>
              {analytics.upcomingCount}
            </span>
            <span className="deadline-box-label">Upcoming Deadlines</span>
          </div>
        </div>
      </article>
    </section>
  );
}
