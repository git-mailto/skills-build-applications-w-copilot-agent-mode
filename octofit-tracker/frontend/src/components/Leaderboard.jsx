import ResourceState from './ResourceState'
import { useCollection } from '../hooks/useCollection'

// Codespaces endpoint: https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/leaderboard/
const leaderboardEndpoint = '/api/leaderboard/'

export default function Leaderboard() {
  const { error, items, loading } = useCollection(leaderboardEndpoint)

  return (
    <section>
      <div className="view-heading"><div><h1>Leaderboard</h1><p>Friendly competition for steady effort.</p></div></div>
      <div className="resource-panel">
        <ResourceState error={error} items={items} loading={loading} emptyMessage="The leaderboard is waiting for its first activity.">
          {items.map((entry) => (
            <article className="resource-card d-flex align-items-center gap-3" key={entry.userId || entry._id}>
              <strong className="fs-4 text-secondary">#{entry.rank}</strong>
              <div className="flex-grow-1"><h2>{entry.name}</h2><p className="resource-meta">{entry.teamId} · {entry.weeklyMinutes} minutes this week</p></div>
              <span className="points-badge">{entry.totalPoints} pts</span>
            </article>
          ))}
        </ResourceState>
      </div>
    </section>
  )
}