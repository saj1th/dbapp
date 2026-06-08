export type ThemeName = 'default' | 'ivory-gold'

const STORAGE_KEY = 'dapp-theme'

export function getStoredTheme(): ThemeName {
  return localStorage.getItem(STORAGE_KEY) === 'ivory-gold' ? 'ivory-gold' : 'default'
}

export function applyTheme(theme: ThemeName) {
  const root = document.documentElement
  if (theme === 'default') {
    root.removeAttribute('data-theme')
  } else {
    root.setAttribute('data-theme', theme)
  }
  localStorage.setItem(STORAGE_KEY, theme)
}
