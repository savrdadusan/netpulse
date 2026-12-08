const STORAGE_KEY = 'netpulse_infra_state_v1'

export interface PersistedPayload<T> {
  version: number
  savedAt: string
  data: T
}

export const storageService = {
  load<T>(fallback: T): T {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return fallback
      const parsed = JSON.parse(raw) as PersistedPayload<T>
      return parsed.data ?? fallback
    } catch {
      return fallback
    }
  },

  save<T>(data: T): void {
    try {
      const payload: PersistedPayload<T> = {
        version: 1,
        savedAt: new Date().toISOString(),
        data
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch (err) {
      console.error('Failed to persist state to localStorage:', err)
    }
  },

  clear(): void {
    localStorage.removeItem(STORAGE_KEY)
  }
}
