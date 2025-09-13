import { STORAGE_KEYS } from '@/shared/types'

export class Storage {
  static get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch {
      return null
    }
  }

  static set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.warn(`Failed to save to localStorage: ${key}`)
    }
  }

  static remove(key: string): void {
    try {
      localStorage.removeItem(key)
    } catch {
      console.warn(`Failed to remove from localStorage: ${key}`)
    }
  }

  static clear(): void {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key)
      })
    } catch {
      console.warn('Failed to clear localStorage')
    }
  }
}

export const themeStorage = {
  get: () => Storage.get<string>(STORAGE_KEYS.THEME_MODE) || 'light',
  set: (mode: string) => Storage.set(STORAGE_KEYS.THEME_MODE, mode),
}