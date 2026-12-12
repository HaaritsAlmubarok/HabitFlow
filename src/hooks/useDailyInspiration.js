import { useCallback, useEffect, useState } from 'react'
import { DAILY_INSPIRATION_FALLBACK } from '../data/dailyInspiration.js'

const DAILY_INSPIRATION_URL =
  'https://jsonplaceholder.typicode.com/todos?userId=1'

function parseInspiration(value) {
  if (
    !Array.isArray(value) ||
    !value.every(
      (item) =>
        item &&
        Number.isInteger(item.id) &&
        typeof item.title === 'string' &&
        item.title.trim() &&
        typeof item.completed === 'boolean',
    )
  ) {
    throw new Error('The Daily Inspiration response had an unexpected format.')
  }

  return value.map(({ id, title, completed }) => ({
    id,
    title,
    completed,
  }))
}

function useDailyInspiration() {
  const [requestNumber, setRequestNumber] = useState(0)
  const [state, setState] = useState({
    items: [],
    isLoading: true,
    error: null,
    isFallback: false,
  })

  useEffect(() => {
    const controller = new AbortController()
    let isCurrent = true

    async function loadInspiration() {
      try {
        const response = await fetch(DAILY_INSPIRATION_URL, {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(
            `Daily Inspiration request failed with status ${response.status}.`,
          )
        }

        const items = parseInspiration(await response.json())
        if (!isCurrent) return

        setState({
          items,
          isLoading: false,
          error: null,
          isFallback: false,
        })
      } catch (error) {
        if (!isCurrent || error.name === 'AbortError') return

        setState({
          items: DAILY_INSPIRATION_FALLBACK,
          isLoading: false,
          error:
            'Daily Inspiration is temporarily unavailable. Showing local suggestions instead.',
          isFallback: true,
        })
      }
    }

    loadInspiration()

    return () => {
      isCurrent = false
      controller.abort()
    }
  }, [requestNumber])

  const retry = useCallback(() => {
    setState((current) => ({ ...current, isLoading: true, error: null }))
    setRequestNumber((current) => current + 1)
  }, [])

  return { ...state, retry }
}

export default useDailyInspiration
