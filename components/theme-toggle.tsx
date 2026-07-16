'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isDarkMode = document.documentElement.classList.contains('dark')
    setIsDark(isDarkMode)
  }, [])

  const toggleTheme = () => {
    const html = document.documentElement
    const newIsDark = !isDark
    
    if (newIsDark) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
    
    setIsDark(newIsDark)
    localStorage.setItem('octacrew-theme', newIsDark ? 'dark' : 'light')
  }

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-lg bg-muted animate-pulse" />
    )
  }

  return (
    <button
      onClick={toggleTheme}
      className="group relative w-10 h-10 rounded-lg bg-muted hover:bg-muted/80 flex items-center justify-center transition-all duration-300"
      aria-label="Toggle theme"
    >
      <div className="relative w-5 h-5">
        {isDark ? (
          <Sun
            className="w-5 h-5 text-primary transition-all duration-300 rotate-0 group-hover:rotate-180"
          />
        ) : (
          <Moon
            className="w-5 h-5 text-primary transition-all duration-300 rotate-0 group-hover:-rotate-180"
          />
        )}
      </div>
    </button>
  )
}
