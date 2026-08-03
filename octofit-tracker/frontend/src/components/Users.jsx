import ResourceState from './ResourceState'
import { useCollection } from '../hooks/useCollection'

// Codespaces endpoint: https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/users/
const usersEndpoint = '/api/users/'

export default function Users() {
  const { error, items, loading } = useCollection(usersEndpoint)

  return (
    <section>
      <div className="view-heading"><div><h1>People</h1><p>Students and coaches building active habits together.</p></div></div>
      <div className="resource-panel">
        <ResourceState error={error} items={items} loading={loading} emptyMessage="No OctoFit members have joined yet.">
          <div className="table-responsive"><table className="table resource-table"><thead><tr><th>Name</th><th>Role</th><th>Team</th><th>Goal</th></tr></thead><tbody>
            {items.map((user) => <tr key={user.userId || user._id}><td><strong>{user.name}</strong>{user.grade && <><br /><span className="resource-meta">Grade {user.grade}</span></>}</td><td className="text-capitalize">{user.role}</td><td>{user.teamId}</td><td>{user.fitnessGoal}</td></tr>)}
          </tbody></table></div>
        </ResourceState>
      </div>
    </section>
  )
}