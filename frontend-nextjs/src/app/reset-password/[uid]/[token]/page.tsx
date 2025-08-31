'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'

export default function ResetPasswordPage() {
  const { uid, token } = useParams()
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      const res = await fetch(`http://localhost:8000/api/reset-password/${uid}/${token}/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })

      if (res.ok) {
        router.push('/reset-password/success')
      } else {
        const data = await res.json()
        setError(data.detail || 'Eroare la resetare.')
      }
    } catch {
      setError('Eroare de rețea.')
    }
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#1e1e1e] text-[#cc6169] px-6 py-20 flex justify-center">
      <div className="max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4 text-center">Resetare Parolă</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="Parola nouă"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded text-black dark:text-white dark:bg-[#1e1e1e] dark:border-gray-600"
          />
          <button
            type="submit"
            className="w-full bg-[#cc6169] hover:bg-[#b2515b] text-white py-2 rounded font-semibold"
          >
            Resetează parola
          </button>
        </form>
        {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
      </div>
    </main>
  )
}
