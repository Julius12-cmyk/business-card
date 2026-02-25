'use client'

import { useState, useEffect } from 'react'

export default function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    // Check if user prefers dark mode
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true)
      document.documentElement.classList.add('dark')
    } else {
      setDarkMode(false)
      document.documentElement.classList.remove('dark')
    }
  }, [])

  const toggleDarkMode = () => {
    if (darkMode) {
      localStorage.theme = 'light'
      document.documentElement.classList.remove('dark')
      setDarkMode(false)
    } else {
      localStorage.theme = 'dark'
      document.documentElement.classList.add('dark')
      setDarkMode(true)
    }
  }

  return (
    <button
      onClick={toggleDarkMode}
      className="fixed top-4 right-4 p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110 z-50"
    >
      {darkMode ? (
        <span className="text-2xl">☀️</span> // Sun for light mode
      ) : (
        <span className="text-2xl">🌙</span> // Moon for dark mode
      )}
    </button>
  )
}