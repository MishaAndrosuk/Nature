export interface ContactForm {
  name: string
  message: string
}

export interface GalleryItem {
  id: string
  title: string
  image: string
  alt: string
}

export interface FeatureItem {
  id: string
  title: string
  description: string
  icon: React.ReactNode
}

export interface OrbitCard {
  id: string
  title: string
  image: string
  link?: string
}

export interface NavItem {
  id: string
  label: string
  href: string
}

export interface SocialLink {
  id: string
  label: string
  href: string
  icon: React.ReactNode
}

export type ThemeMode = 'light' | 'dark'

export interface ThemeState {
  mode: ThemeMode
  toggleTheme: () => void
}

export interface AppSettings {
  theme: ThemeMode
  language: string
  reducedMotion: boolean
}

export const STORAGE_KEYS = {
  THEME_MODE: 'nature-spa-theme',
  SETTINGS: 'nature-spa-settings',
} as const