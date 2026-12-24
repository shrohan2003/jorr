import { useSyncExternalStore } from 'react'

/**
 * A small store that lives in memory and is mirrored to localStorage.
 * `parse` receives whatever was saved and must return a safe value, so old or
 * edited data can never break the page.
 */
export function createPersisted<T>(key: string, initial: T, parse: (saved: unknown) => T) {
  let value: T | undefined
  const listeners = new Set<() => void>()

  const load = (): T => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initial : parse(JSON.parse(saved))
    } catch {
      return initial
    }
  }
  const get = (): T => (value ??= load())
  const notify = () => listeners.forEach((listener) => listener())

  const onOtherTab = (event: StorageEvent) => {
    if (event.key === key || event.key === null) {
      value = undefined
      notify()
    }
  }

  return {
    get,
    set(next: T) {
      value = next
      try {
        localStorage.setItem(key, JSON.stringify(next))
      } catch {
        // Private browsing or a full disk: the store still works for this visit.
      }
      notify()
    },
    use(): T {
      return useSyncExternalStore(
        (listener) => {
          if (listeners.size === 0) window.addEventListener('storage', onOtherTab)
          listeners.add(listener)
          return () => {
            listeners.delete(listener)
            if (listeners.size === 0) window.removeEventListener('storage', onOtherTab)
          }
        },
        get,
        () => initial,
      )
    },
  }
}

const never = () => () => {}
/** False while the prerendered HTML is being taken over, true afterwards. */
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false)
