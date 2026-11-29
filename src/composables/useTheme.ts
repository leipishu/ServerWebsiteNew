import { ref, watch } from 'vue'

export type ThemeName = 'light' | 'dark'

const STORAGE_KEY = 'lp-theme'
const THEME_COLOR: Record<ThemeName, string> = {
  dark: '#100e0c',
  light: '#efe8d7'
}

function readInitial(): ThemeName {
  if (typeof window === 'undefined') return 'dark'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    /* 隐私模式下忽略 */
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

const theme = ref<ThemeName>(readInitial())
let initialized = false

function apply(value: ThemeName) {
  const root = document.documentElement
  root.dataset.theme = value
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', THEME_COLOR[value])
}

export function useTheme() {
  if (!initialized && typeof window !== 'undefined') {
    initialized = true
    apply(theme.value)
    watch(theme, (value) => {
      apply(value)
      try {
        window.localStorage.setItem(STORAGE_KEY, value)
      } catch {
        /* 忽略 */
      }
    })
  }

  const toggle = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  const setTheme = (value: ThemeName) => {
    theme.value = value
  }

  return { theme, toggle, setTheme }
}
