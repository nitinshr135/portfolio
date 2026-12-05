'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

// Where the visitor's choice is kept. The old site wrote 'theme' = 'dark' on every first visit,
// so that key is ignored and light stays the default.
const STORAGE_KEY = 'color-mode'

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

// Light is the default. The inline script in layout.tsx has already applied a saved dark choice before paint.
export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    if (document.documentElement.dataset.mode === 'dark') setTheme('dark')
  }, [])

  const toggleTheme = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light'
    const root = document.documentElement
    if (next === 'dark') root.dataset.mode = 'dark'
    else delete root.dataset.mode
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
    setTheme(next)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
