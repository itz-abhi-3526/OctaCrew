'use client'

import { useEffect, useState } from 'react'

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check saved preference or system preference
    const saved = localStorage.getItem('octacrew-theme')
    if (saved) {
      document.documentElement.classList.toggle('dark', saved === 'dark')
    } else {
      const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches
      document.documentElement.classList.toggle('dark', prefersDark)
      localStorage.setItem('octacrew-theme', prefersDark ? 'dark' : 'light')
    }
  }, [])

  if (!mounted) return <>{children}</>

  return <>{children}</>
}
