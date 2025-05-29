'use client'
import { useState } from 'react'

export default function Home() {
  const [date, setDate] = useState('')
  const [site, setSite] = useState('')
  const [breaches, setBreaches] = useState([])

  const handleSearch = async () => {
    const res = await fetch('http://localhost:8000/api/breaches?date=' + date + '&site=' + site)
    const data = await res.json()
    setBreaches(data)
  }

  return (
    <main className="flex min-h-screen items-start justify-center bg-white dark:bg-[#1e1e1e] text-[#cc6169] px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-center">Dashboard Monitorizare Breșe</h1>
        <div className="bg-white dark:bg-[#1e1e1e] shadow-md rounded-lg p-6 mb-6 transition-colors">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-sm mb-1">Data</label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#cc6169] dark:bg-[#1e1e1e] dark:text-white"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[#cc6169] mb-1">Domeniu sau URL</label>
              <input
                type="text"
                placeholder="ex: example.com"
                value={site}
                onChange={e => setSite(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#cc6169] dark:bg-[#1e1e1e] dark:text-white text-gray-900"
              />
            </div>
          </div>
          <div className="mt-4 text-center">
            <button
              onClick={handleSearch}
              className="bg-[#cc6169] hover:bg-[#b2515b] text-white font-semibold px-6 py-2 rounded-lg transition duration-200"
            >
              Caută
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {breaches.length === 0 && (
            <p className="text-center text-[#cc6169]">Nicio breșă afișată. Completează formularul de mai sus.</p>
          )}
          {breaches.map((b, i) => (
            <div key={i} className="bg-white shadow rounded-lg p-4 border-l-4 border-[#cc6169] dark:bg-[#1e1e1e]">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h2 className="text-lg font-semibold text-[#cc6169]">{b.source}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{b.date} — Severitate: <span className="font-semibold">{b.severity}</span></p>
                </div>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{b.description}</p>
              <p className="text-sm font-medium text-green-700 dark:text-green-400">✅ Acțiune recomandată: {b.recommendedAction}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
