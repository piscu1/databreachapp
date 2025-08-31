'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    password: ''
  })

  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('authToken')
    if (token) {
      router.push('/dashboard') 
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('http://localhost:8000/api/register/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        router.push('/login')
      } else {
        const data = await res.json()
        alert(`Eroare: ${JSON.stringify(data)}`)
      }
    } catch (err) {
      alert('Eroare la conexiune cu serverul.')
    }
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#1e1e1e] text-[#cc6169] px-4 py-10">
      <div className="max-w-md mx-auto bg-white dark:bg-[#1e1e1e] shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Înregistrare</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="first_name" placeholder="Prenume" value={formData.first_name} onChange={handleChange} required className="w-full px-4 py-2 border dark:border-gray-600 dark:text-white dark:bg-[#1e1e1e] text-gray-900 rounded" />
          <input name="last_name" placeholder="Nume" value={formData.last_name} onChange={handleChange} required className="w-full px-4 py-2 border dark:border-gray-600 dark:text-white dark:bg-[#1e1e1e] text-gray-900 rounded" />
          <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border dark:text-white dark:border-gray-600 dark:bg-[#1e1e1e] text-gray-900 rounded" />
          <input name="phone_number" placeholder="Telefon" value={formData.phone_number} onChange={handleChange} required className="w-full px-4 py-2 border dark:border-gray-600 dark:text-white dark:bg-[#1e1e1e] text-gray-900 rounded" />
          <input name="password" type="password" placeholder="Parolă" value={formData.password} onChange={handleChange} required className="w-full px-4 py-2 border dark:border-gray-600 dark:text-white dark:bg-[#1e1e1e] text-gray-900 rounded" />
          <button type="submit" className="w-full bg-[#cc6169] hover:bg-[#b2515b] text-white py-2 rounded">Register</button>
        </form>
      </div>
    </main>
  )
}
