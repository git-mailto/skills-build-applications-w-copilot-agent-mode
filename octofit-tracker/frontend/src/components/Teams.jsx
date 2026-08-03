import ResourceState from './ResourceState'
import { useCollection } from '../hooks/useCollection'

// Codespaces endpoint: https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/teams/
const teamsEndpoint = '/api/teams/'

export default function Teams() {
  const { error, items, loading } = useCollection(teamsEndpoint)

  return (
    <section>
      <div className="view-heading"><div><h1>Teams</h1><p>Find the people who make fitness feel social.</p></div></div>
      <div className="resource-panel">
        <ResourceState error={error} items={items} loading={loading} emptyMessage="No teams have been created yet.">
          {items.map((team) => (
            <article className="resource-card" key={team.teamId || team._id}>
              <h2>{team.name}</h2><p className="resource-meta">Coach: {team.coach} · {team.memberCount} members</p>
              <p className="mt-2 mb-0">{team.motto}</p>
            </article>
          ))}
        </ResourceState>
      </div>
    </section>
  )
}