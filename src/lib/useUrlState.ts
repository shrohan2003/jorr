import { useEffect, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router'
import { useHydrated } from './persisted'

/**
 * State that is mirrored to the address bar. The router applies URL changes a
 * moment later, so the page works from its own copy: two quick clicks or a
 * dragged slider never overwrite each other.
 */
export function useUrlState<T extends object>(read: (params: URLSearchParams) => T, write: (value: T) => URLSearchParams) {
  const [params, setParams] = useSearchParams()
  const { key, state } = useLocation()
  const hydrated = useHydrated()
  // The prerendered page knows no parameters, so the first render must not either.
  const [value, setValue] = useState(() => read(hydrated ? params : new URLSearchParams()))
  const latest = useRef(value)
  const first = useRef(true)

  const show = (next: T) => {
    latest.current = next
    setValue(next)
  }

  useEffect(() => {
    // Follow links and the back button, but not our own updates.
    if (first.current || !(state as { own?: boolean } | null)?.own) show(read(params))
    first.current = false
  }, [key])

  const update = (change: Partial<T>) => {
    show({ ...latest.current, ...change })
    setParams(write(latest.current), { replace: true, preventScrollReset: true, state: { own: true } })
  }
  return [value, update] as const
}
