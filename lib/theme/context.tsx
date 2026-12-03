'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

type ThemeMode = 'light' | 'mono'

interface ThemeContextType {
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  fontSize: number
  setFontSize: (size: number) => void
  toggleTheme: () => void
  adjustFont: (delta: number) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>('light')
  const [fontSize, setFontSizeState] = useState(16)

  // Initialize from localStorage (light-only policy)
  useEffect(() => {
    const raw = localStorage.getItem('theme')
    const savedTheme: ThemeMode = raw === 'mono' ? 'mono' : 'light'
    const savedSize = parseInt(localStorage.getItem('fontSize') || '16')

    setThemeState(savedTheme)
    setFontSizeState(savedSize)

    localStorage.setItem('theme', savedTheme)
    applyTheme(savedTheme)
    applyFontSize(savedSize)
  }, [])

  const applyTheme = (t: ThemeMode) => {
    const safeTheme: ThemeMode = t === 'mono' ? 'mono' : 'light'
    document.documentElement.setAttribute('data-theme', safeTheme)
    document.documentElement.setAttribute('data-active-theme', 'light')
    document.documentElement.classList.remove('dark')
    document.documentElement.classList.add('light')
  }

  const applyFontSize = (size: number) => {
    document.documentElement.style.setProperty('--font-size-base', `${size}px`)
  }

  const setTheme = (t: ThemeMode) => {
    const safeTheme: ThemeMode = t === 'mono' ? 'mono' : 'light'
    setThemeState(safeTheme)
    localStorage.setItem('theme', safeTheme)
    applyTheme(safeTheme)
  }

  const setFontSize = (size: number) => {
    const next = Math.min(20, Math.max(12, size))
    setFontSizeState(next)
    localStorage.setItem('fontSize', String(next))
    applyFontSize(next)
  }

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'mono' : 'light')
  }

  const adjustFont = (delta: number) => {
    setFontSize(fontSize + delta)
  }

  return (
    <ThemeContext.Provider value={{ 
      theme, setTheme, 
      fontSize, setFontSize, 
      toggleTheme, adjustFont
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
