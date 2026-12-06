import { useState } from 'react'

// Tema awal sudah dipasang oleh skrip di index.html; hook ini hanya membaca dan mengubahnya.
export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  function toggle() {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
    setDark(next)
  }

  return { dark, toggle }
}
