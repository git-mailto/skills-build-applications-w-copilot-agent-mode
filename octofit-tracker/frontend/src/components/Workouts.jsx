import ResourceState from './ResourceState'
import { useCollection } from '../hooks/useCollection'

// Codespaces endpoint: https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/workouts/
const workoutsEndpoint = '/api/workouts/'

export default function Workouts() {
  const { error, items, loading } = useCollection(workoutsEndpoint)

  return (
    <section>
      <div className="view-heading"><div><h1>Workout ideas</h1><p>Choose a session that meets you where you are today.</p></div></div>
      <div className="resource-panel">
        <ResourceState error={error} items={items} loading={loading} emptyMessage="No workout suggestions are available yet.">
          {items.map((workout) => (
            <article className="resource-card" key={workout.workoutId || workout._id}>
              <div className="d-flex justify-content-between gap-3"><div><h2>{workout.title}</h2><p className="resource-meta text-capitalize">{workout.focusArea} · {workout.level} · {workout.durationMinutes} min</p></div><span className="points-badge">{workout.level}</span></div>
              <p className="mb-0 mt-2">{workout.description}</p>
            </article>
          ))}
        </ResourceState>
      </div>
    </section>
  )
}