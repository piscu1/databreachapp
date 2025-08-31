'use client'

import { useEffect, useState } from 'react'

type MonitoredEntry = {
  id: number
  email: string
}

export default function DashboardPage() {
  const [emails, setEmails] = useState<MonitoredEntry[]>([])
  const [newEmail, setNewEmail] = useState('')
  const [error, setError] = useState('')
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editValue, setEditValue] = useState('')
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null

  const fetchData = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/monitored/', {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (!res.ok) throw new Error('Eroare la încărcarea datelor.')
      const data = await res.json()
      setEmails(data)
    } catch (err) {
      setError('Eroare la încărcarea datelor.')
    }
  }

  useEffect(() => {
    fetchData()
    const theme = localStorage.getItem('theme') || 'dark'
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [])

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const handleAdd = async () => {
    if (!isValidEmail(newEmail)) {
      setError('Introduceți o adresă de email validă.')
      return
    }

    if (emails.some(e => e.email === newEmail)) {
      setError('Această adresă este deja adăugată.')
      return
    }

    try {
      const res = await fetch('http://localhost:8000/api/monitored/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ email: newEmail })
      })
      if (!res.ok) throw new Error('Eroare la adăugare.')
      setNewEmail('')
      setError('')
      fetchData()
    } catch {
      setError('Eroare la adăugarea emailului.')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8000/api/monitored/${id}/`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      })
      if (!res.ok) throw new Error('Eroare la ștergere.')
      fetchData()
    } catch {
      setError('Eroare la ștergere.')
    }
  }

  const handleEditClick = (index: number) => {
    if (editingIndex === index) {
      setEditingIndex(null)
      setEditValue('')
    } else {
      setEditingIndex(index)
      setEditValue(emails[index].email)
    }
    setError('')
  }

  const handleEditSave = async () => {
    if (!isValidEmail(editValue)) {
      setError('Email invalid la editare.')
      return
    }

    if (editingIndex === null) return

    const id = emails[editingIndex].id

    try {
      const res = await fetch(`http://localhost:8000/api/monitored/${id}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ email: editValue })
      })
      if (!res.ok) throw new Error('Eroare la salvare.')
      setEditingIndex(null)
      setEditValue('')
      fetchData()
    } catch {
      setError('Eroare la salvarea modificării.')
    }
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#1e1e1e] text-[#cc6169] dark:text-[#cc6169] px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">Dashboard Monitorizare</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="email"
          placeholder="Adaugă email"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          className="px-4 py-2 rounded text-black border border-gray-300 dark:border-gray-600 w-80"
        />
        <button
          onClick={handleAdd}
          className="bg-[#cc6169] hover:bg-[#b2515b] px-4 py-2 rounded text-white font-semibold"
        >
          Adaugă
        </button>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <table className="w-full border border-[#cc6169] text-black dark:text-white">
        <thead className="bg-[#cc6169] text-white">
          <tr>
            <th className="text-left p-2 w-2/3">Email Monitorizat</th>
            <th className="text-right p-2 w-1/3"></th>
          </tr>
        </thead>
        <tbody>
          {emails.map((entry, index) => (
            <tr key={entry.id} className="border-t border-[#cc6169] dark:border-[#cc6169]">
              <td className="p-2 w-2/3 min-h-[48px] align-middle">
                {editingIndex === index ? (
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="px-2 py-1 rounded text-black w-full"
                  />
                ) : (
                  entry.email
                )}
              </td>
              <td className="p-2 w-1/3 align-middle">
                <div className="flex justify-end items-center gap-2 min-h-[40px]">
                  {editingIndex === index ? (
                    <>
                      <button
                        onClick={() => setEditingIndex(null)}
                        className="text-black dark:text-white hover:underline text-sm"
                      >
                        Anulează
                      </button>
                      <button
                        onClick={handleEditSave}
                        className="bg-[#cc6169] hover:bg-[#b2515b] text-white px-2 py-1 rounded text-sm"
                      >
                        Salvează
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleEditClick(index)}
                      className="text-black dark:text-white hover:underline text-sm"
                    >
                      Edit
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(entry.id)}
                    className="text-[#cc6169] hover:underline text-sm"
                  >
                    Șterge
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
