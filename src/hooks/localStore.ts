import { useSyncExternalStore } from 'react'

export interface LocalStore<T> {
  get(): T
  set(next: T): void
  subscribe(listener: () => void): () => void
  empty: T
}

/**
 * A localStorage key shared by every component that reads it. Safe to import
 * during prerendering: the server snapshot never touches localStorage.
 */
export function createLocalStore<T>(key: string, parse: (raw: string | null) => T, empty: T): LocalStore<T> {
  const listeners = new Set<() => void>()
  let cachedRaw: string | null | undefined
  let cached = empty

  function get(): T {
    let raw: string | null
    try {
      raw = localStorage.getItem(key)
    } catch {
      return empty
    }
    if (raw !== cachedRaw) {
      cachedRaw = raw
      try {
        cached = parse(raw)
      } catch {
        cached = empty
      }
    }
    return cached
  }

  function set(next: T) {
    localStorage.setItem(key, JSON.stringify(next instanceof Set ? [...next] : next))
    listeners.forEach(l => l())
  }

  function subscribe(listener: () => void) {
    listeners.add(listener)
    const onStorage = (e: StorageEvent) => { if (e.key === key) listener() }
    window.addEventListener('storage', onStorage)
    return () => {
      listeners.delete(listener)
      window.removeEventListener('storage', onStorage)
    }
  }

  return { get, set, subscribe, empty }
}

/** Current value; the prerendered HTML and the first hydration render see `store.empty`. */
export function useLocalStore<T>(store: LocalStore<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, () => store.empty)
}
