
'use client'
import { useEffect, useState } from 'react'

export default function DashboardPage() {
  const [breaches, setBreaches] = useState([])
  const [filters, setFilters] = useState({ date: '', severity: '', source: '' })

  const fetchBreaches = async () => {
    let query = Object.entries(filters)
      .filter(([_, v]) => v)
      .map(([k, v]) => `\${k}=\${encodeURIComponent(v)}`)
      .join('&')

    const res = await fetch(`http://localhost:8000/api/breaches?\${query}`)
    const data = await res.json()
    setBreaches(data)
  }

  useEffect(() => { fetchBreaches() }, [])

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard Monitorizare</h1>
      <div className="mb-4 space-x-2">
        <input type="date" name="date" onChange={handleChange} className="border px-2 py-1 rounded" />
        <select name="severity" onChange={handleChange} className="border px-2 py-1 rounded">
          <option value="">Toate severitățile</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>
        <select name="source" onChange={handleChange} className="border px-2 py-1 rounded">
          <option value="">Toate sursele</option>
          <option value="HaveIBeenPwned">HaveIBeenPwned</option>
          <option value="DeHashed">DeHashed</option>
          <option value="SpyCloud">SpyCloud</option>
          <option value="DarkWeb">DarkWeb</option>
        </select>
        <button onClick={fetchBreaches} className="bg-blue-600 text-white px-4 py-1 rounded">Filtrează</button>
      </div>

      <div className="grid gap-4">
        {breaches.map((b, i) => (
          <div key={i} className="border border-gray-300 dark:border-gray-600 p-4 rounded shadow">
            <p><strong>Data:</strong> {b.date}</p>
            <p><strong>Tip:</strong> {b.type}</p>
            <p><strong>Sursă:</strong> {b.source}</p>
            <p><strong>Severitate:</strong> {b.severity}</p>
            <p><strong>Scor Risc:</strong> {b.riskScore}</p>
            <p><strong>Recomandare:</strong> {b.recommendedAction}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
