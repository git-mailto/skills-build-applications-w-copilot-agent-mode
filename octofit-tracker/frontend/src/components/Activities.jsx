import ResourceState from './ResourceState'
import { useCollection } from '../hooks/useCollection'

// Codespaces endpoint: https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/activities/
const activitiesEndpoint = '/api/activities/'

export default function Activities() {
  const { error, items, loading } = useCollection(activitiesEndpoint)
  const totalPoints = items.reduce((total, activity) => total + (activity.points || 0), 0)

  return (
    <section>
      <div className="view-heading">
        <div>
          <h1>Activity log</h1>
          <p>Celebrate every session, from a walk to a workout.</p>
        </div>
        <span className="points-badge">{totalPoints} total points</span>
      </div>
      <div className="resource-panel">
        <ResourceState error={error} items={items} loading={loading} emptyMessage="No activity has been logged yet.">
          <div className="table-responsive">
            <table className="table resource-table">
              <thead><tr><th>Activity</th><th>Student</th><th>Duration</th><th>Points</th></tr></thead>
              <tbody>
                {items.map((activity) => (
                  <tr key={activity.activityId || activity._id}>
                    <td><strong>{activity.title}</strong><br /><span className="resource-meta">{activity.type}</span></td>
                    <td>{activity.userId}</td><td>{activity.durationMinutes} min</td>
                    <td><span className="points-badge">{activity.points}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ResourceState>
      </div>
    </section>
  )
}