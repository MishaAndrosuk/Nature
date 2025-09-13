import { create } from 'zustand'
import { ThemeMode } from '@/shared/types'
import { themeStorage } from '@/shared/lib/storage'

interface ThemeStore {
  mode: ThemeMode
  toggleTheme: () => void
  setTheme: (mode: ThemeMode) => void
}

export const useThemeStore = create<ThemeStore>((set, get) => ({
  mode: (themeStorage.get() as ThemeMode) || 'light',
  
  toggleTheme: () => {
    const currentMode = get().mode
    const newMode = currentMode === 'light' ? 'dark' : 'light'
    set({ mode: newMode })
    themeStorage.set(newMode)
  },
  
  setTheme: (mode: ThemeMode) => {
    set({ mode })
    themeStorage.set(mode)
  },
}))