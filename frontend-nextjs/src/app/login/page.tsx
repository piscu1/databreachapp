'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('authToken')
    if (token) {
      router.push('/')
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('http://localhost:8000/api/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (res.ok) {
        localStorage.setItem('authToken', data.access)
        router.push('/')
      } else {
        alert(`Eroare: ${JSON.stringify(data)}`)
      }
    } catch (err) {
      alert('Eroare la conexiune cu serverul.')
    }
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#1e1e1e] text-[#cc6169] px-4 py-10">
      <div className="max-w-md mx-auto bg-white dark:bg-[#1e1e1e] shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-[#cc6169]">Autentificare</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border text-gray-900 border-gray-300 dark:border-gray-600 dark:bg-[#1e1e1e] dark:text-white rounded"
          />
          <input
            type="password"
            placeholder="Parolă"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border text-gray-900 border-gray-300 dark:border-gray-600 dark:bg-[#1e1e1e] dark:text-white rounded"
          />
          <button
            type="submit"
            className="w-full bg-[#cc6169] hover:bg-[#b2515b] text-white py-2 rounded"
          >
            Login
          </button>
        </form>

        <div className="mt-4 flex justify-between text-sm">
          <button onClick={() => router.push('/forgot-password')} className="text-[#cc6169] underline">
            Ai uitat parola?
          </button>
          <button onClick={() => router.push('/register')} className="text-[#cc6169] underline">
            N-ai cont? Înregistrează-te
          </button>
        </div>
      </div>
    </main>
  )
}
