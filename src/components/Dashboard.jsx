import { useSelector } from 'react-redux';
import { selectTaskStats } from '../store/selectors';
import { PRIORITY_LABELS } from '../constants';

/**
 * Task completion statistics and priority breakdown.
 */
export function Dashboard() {
  const stats = useSelector(selectTaskStats);

  return (
    <section className="dashboard" aria-label="Task statistics">
      <h2 className="dashboard-title">Overview</h2>
      <div className="dashboard-grid">
        <div className="stat-card stat-card--total">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total tasks</span>
        </div>
        <div className="stat-card stat-card--active">
          <span className="stat-value">{stats.active}</span>
          <span className="stat-label">Active</span>
        </div>
        <div className="stat-card stat-card--completed">
          <span className="stat-value">{stats.completed}</span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat-card stat-card--rate">
          <span className="stat-value">{stats.completionRate}%</span>
          <span className="stat-label">Completion rate</span>
        </div>
      </div>
      <div className="dashboard-priority">
        <h3 className="dashboard-subtitle">By priority</h3>
        <div className="priority-bars">
          {Object.entries(PRIORITY_LABELS).map(([key, label]) => (
            <div key={key} className="priority-bar-row">
              <span className="priority-bar-label">{label}</span>
              <div className="priority-bar-track">
                <div
                  className={`priority-bar-fill priority-bar-fill--${key}`}
                  style={{
                    width: stats.total
                      ? `${(stats.byPriority[key] / stats.total) * 100}%`
                      : '0%',
                  }}
                  role="progressbar"
                  aria-valuenow={stats.byPriority[key]}
                  aria-valuemin={0}
                  aria-valuemax={stats.total}
                  aria-label={`${label}: ${stats.byPriority[key]} tasks`}
                />
              </div>
              <span className="priority-bar-count">{stats.byPriority[key]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
