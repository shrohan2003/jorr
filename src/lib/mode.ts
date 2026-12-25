import { useSyncExternalStore } from 'react'

/** Night is the default. A saved choice is applied before the first paint by the small script in index.html. */
export type Mode = 'night' | 'day'

export const MODE_KEY = 'jorr-mode'
const listeners = new Set<() => void>()

const read = (): Mode => (document.documentElement.dataset.mode === 'day' ? 'day' : 'night')

export function setMode(mode: Mode) {
  const change = () => {
    document.documentElement.dataset.mode = mode
    listeners.forEach((listener) => listener())
  }
  try {
    localStorage.setItem(MODE_KEY, mode)
  } catch {
    // Private browsing: the choice lasts for this visit.
  }
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if ('startViewTransition' in document && !still) document.startViewTransition(change)
  else change()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useMode = () => useSyncExternalStore(subscribe, read, (): Mode => 'night')
