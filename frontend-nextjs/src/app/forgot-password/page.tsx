'use client'

import { useState } from 'react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('')
    setError('')

    try {
      const res = await fetch('http://localhost:8000/api/forgot-password/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })

      if (res.ok) {
        setMessage('Un link de resetare a fost trimis pe email.')
        setEmail('')
      } else {
        const data = await res.json()
        setError(data.detail || 'Eroare la trimiterea emailului.')
      }
    } catch {
      setError('Eroare de rețea.')
    }
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#1e1e1e] px-4 py-10">
      <div className="max-w-md mx-auto bg-white dark:bg-[#1e1e1e] p-6 rounded shadow text-black dark:text-white">
        <h2 className="text-2xl font-bold mb-4 text-center text-[#cc6169]">Recuperare Parolă</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Adresa de email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded text-black dark:text-white dark:bg-[#1e1e1e] dark:border-gray-600"
          />
          <button
            type="submit"
            className="w-full bg-[#cc6169] hover:bg-[#b2515b] text-white py-2 rounded font-semibold"
          >
            Trimite link-ul de resetare
          </button>
        </form>

        {message && <p className="text-green-500 text-center mt-4">{message}</p>}
        {error && <p className="text-red-500 text-center mt-4">{error}</p>}
      </div>
    </main>
  )
}
