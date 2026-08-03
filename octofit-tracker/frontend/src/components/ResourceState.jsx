export default function ResourceState({ children, emptyMessage, error, items, loading }) {
  if (loading) {
    return <div className="loading-state">Loading OctoFit data...</div>
  }

  if (error) {
    return <div className="alert alert-danger error-state" role="alert">{error}</div>
  }

  if (items.length === 0) {
    return <div className="empty-state">{emptyMessage}</div>
  }

  return children
}