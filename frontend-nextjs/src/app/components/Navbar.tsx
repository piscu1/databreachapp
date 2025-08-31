'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark'
    setDarkMode(isDark)
    document.documentElement.classList.toggle('dark', isDark)

    const token = localStorage.getItem('authToken')
    setIsLoggedIn(!!token)
  }, [pathname])

  const toggleTheme = () => {
    const newTheme = !darkMode
    setDarkMode(newTheme)
    localStorage.setItem('theme', newTheme ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', newTheme)
  }

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    setIsLoggedIn(false)
    window.location.href = '/login'
  }

  return (
    <nav className="bg-white dark:bg-[#1e1e1e] px-6 py-2 shadow-md w-full flex justify-between items-center">
      <Link href="/" className="flex items-center">
        <Image
          src="/logo.png"
          alt="Logo"
          width={200}
          height={60}
        />
      </Link>
      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          <>
            <Link href="/profil" title="Profil" className="dark:text-[#cc6169]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A12.053 12.053 0 0112 15c2.21 0 4.256.662 5.879 1.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </Link>
            <Link href="/dashboard" title="Dashboard" className="dark:text-[#cc6169]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h7v7H3V3zm0 11h7v7H3v-7zm11-11h7v7h-7V3zm0 11h7v7h-7v-7z" />
              </svg>
            </Link>
            <button onClick={handleLogout} title="Logout" className="dark:text-[#cc6169]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7" />
              </svg>
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="dark:text-[#cc6169]">Login</Link>
            <Link href="/register" className="dark:text-[#cc6169]">Register</Link>
          </>
        )}
        <button
          onClick={toggleTheme}
          className="px-4 py-1 rounded bg-[#cc6169] hover:bg-[#b2515b] text-white font-semibold"
        >
          {darkMode ? 'Light' : 'Dark'}
        </button>
      </div>
    </nav>
  )
}
