/**
 * Reusable KPI card displaying a metric label, dynamic count, caption, and icon.
 */
export function StatCard({ label, count, caption, icon: Icon, variant }) {
  return (
    <article className={`stat-card stat-card--${variant}`}>
      <div className="stat-card-body">
        <span className="stat-label">{label}</span>
        <strong className="stat-value">{count}</strong>
        <span className="stat-caption">{caption}</span>
      </div>
      <div className="stat-icon-box" aria-hidden="true">
        <Icon />
      </div>
    </article>
  );
}
