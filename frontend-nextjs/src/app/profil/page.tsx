'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ProfilPage() {
  const [userData, setUserData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    password: '',
    current_password: '',
  })
  const [editField, setEditField] = useState<'email' | 'phone' | 'password' | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const router = useRouter()

  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null

  useEffect(() => {
    if (!token) {
      router.push('/login')
      return
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/profile/', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
        if (!res.ok) {
          const data = await res.json()
          console.error(data)
          alert('Eroare la încărcarea datelor.')
        }
        const data = await res.json()
        setUserData(data)
        setLoading(false)
      } catch (err) {
        setError('Eroare la conexiunea cu serverul.')
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserData({ ...userData, [e.target.name]: e.target.value })
  }

  const handleSave = async () => {
    const updateData = {
      email: userData.email,
      phone_number: userData.phone_number,
      ...(editField === 'password' && {
        password: userData.password,
        current_password: userData.current_password
      })
    }

    try {
      const res = await fetch('http://localhost:8000/api/profile/', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updateData)
      })

      if (!res.ok) throw new Error()
      alert('Datele au fost actualizate.')
      setEditField(null)
      setUserData(prev => ({
        ...prev,
        password: '',
        current_password: ''
      }))
    } catch (err) {
      alert('Eroare la actualizarea datelor.')
    }
  }

  if (loading) return <p className="p-4 text-white">Se încarcă...</p>
  if (error) return <p className="p-4 text-red-500">{error}</p>

  return (
    <main className="min-h-screen bg-white dark:bg-[#1e1e1e] text-[#cc6169] dark:text-[#cc6169] px-6 py-10">
      <h1 className="text-2xl font-bold mb-6 ">Profilul Meu</h1>

      <div className="space-y-6 max-w-md">
        <div className="border p-4 rounded bg-white dark:bg-[#2c2c2c]">
          <label>Prenume</label>
          <input
            name="first_name"
            value={userData.first_name}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded text-black dark:text-white dark:bg-[#1e1e1e] dark:border-gray-600 mt-1"
            disabled
          />
        </div>

        <div className="border p-4 rounded bg-white dark:bg-[#2c2c2c]">
          <label>Nume</label>
          <input
            name="last_name"
            value={userData.last_name}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded text-black dark:text-white dark:bg-[#1e1e1e] dark:border-gray-600 mt-1"
            disabled
          />
        </div>

        <div className="border p-4 rounded bg-white dark:bg-[#2c2c2c]">
          <label>Email</label>
          {editField === 'email' ? (
            <>
              <input
                name="email"
                value={userData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded text-black dark:text-white dark:bg-[#1e1e1e] dark:border-gray-600 mt-1"
              />
              <button onClick={handleSave} className="mt-2 bg-[#cc6169] text-white px-4 py-1 rounded">
                Salvează
              </button>
            </>
          ) : (
            <div className="flex justify-between items-center">
              <p className="text-black dark:text-white">{userData.email}</p>
              <button onClick={() => setEditField('email')} className="text-sm underline text-[#cc6169]">
                Schimbă
              </button>
            </div>
          )}
        </div>

        <div className="border p-4 rounded bg-white dark:bg-[#2c2c2c]">
          <label>Telefon</label>
          {editField === 'phone' ? (
            <>
              <input
                name="phone_number"
                value={userData.phone_number}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded text-black dark:text-white dark:bg-[#1e1e1e] dark:border-gray-600 mt-1"
              />
              <button onClick={handleSave} className="mt-2 bg-[#cc6169] text-white px-4 py-1 rounded">
                Salvează
              </button>
            </>
          ) : (
            <div className="flex justify-between items-center">
              <p className="text-black dark:text-white">{userData.phone_number}</p>
              <button onClick={() => setEditField('phone')} className="text-sm underline text-[#cc6169]">
                Schimbă
              </button>
            </div>
          )}
        </div>

        <div className="border p-4 rounded bg-white dark:bg-[#2c2c2c]">
          <label>Parolă</label>
          {editField === 'password' ? (
            <>
              <input
                name="current_password"
                type="password"
                placeholder="Parolă curentă"
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded text-black dark:text-white dark:bg-[#1e1e1e] dark:border-gray-600 mt-1"
              />
              <input
                name="password"
                type="password"
                placeholder="Parolă nouă"
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded text-black dark:text-white dark:bg-[#1e1e1e] dark:border-gray-600 mt-2"
              />
              <button onClick={handleSave} className="mt-2 bg-[#cc6169] text-white px-4 py-1 rounded">
                Salvează
              </button>
            </>
          ) : (
            <div className="flex justify-between items-center">
              <p className="text-black dark:text-white">••••••••</p>
              <button onClick={() => setEditField('password')} className="text-sm underline text-[#cc6169]">
                Schimbă parola
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
