import { useEffect, useState } from 'react'
import { fetchCollection } from '../api'

export function useCollection(endpoint) {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    fetchCollection(endpoint, controller.signal)
      .then(setItems)
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setError('Unable to load this view. Check that the API is running.')
        }
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [endpoint])

  return { error, items, loading }
}