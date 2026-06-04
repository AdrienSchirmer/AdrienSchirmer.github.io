import { ref } from 'vue'

const THEME_KEY = 'portfolio-theme'

const getInitialTheme = () => {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'dark' || stored === 'light') return stored
  } catch {}
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const theme = ref(getInitialTheme())
document.documentElement.setAttribute('data-theme', theme.value)

export function useTheme() {
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', theme.value)
    try { localStorage.setItem(THEME_KEY, theme.value) } catch {}
  }
  return { theme, toggleTheme }
}
