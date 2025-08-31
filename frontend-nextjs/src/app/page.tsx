'use client'

import { useState } from 'react'

export default function HomePage() {
  const [email, setEmail] = useState('')
  const [results, setResults] = useState<any[] | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [riskLevel, setRiskLevel] = useState<string | null>(null)

  const getRiskScore = (dataClasses: string[] = []) => {
    let score = 0
    for (const d of dataClasses) {
      if (
        ['Passwords', 'Password hints', 'Credit card numbers', 'PasswordsEncrypted'].includes(d)
      ) {
        score += 3
      } else if (['Email addresses', 'Usernames', 'Phone numbers'].includes(d)) {
        score += 2
      } else {
        score += 1
      }
    }
    return score
  }

  const classifyTotalScore = (totalScore: number) => {
    if (totalScore >= 8) return 'Înalt'
    if (totalScore >= 4) return 'Mediu'
    return 'Scăzut'
  }

  const handleCheck = async () => {
    setLoading(true)
    setError('')
    setResults(null)
    setRiskLevel(null)

    try {
      const res = await fetch('http://localhost:8000/api/check-breach/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })

      if (res.status === 404) {
        setResults([])
        setRiskLevel('Scăzut')
      } else if (res.ok) {
        const data = await res.json()
        setResults(data)

        const totalScore = data.reduce((acc: number, breach: any) => {
          return acc + getRiskScore(breach.DataClasses || [])
        }, 0)

        setRiskLevel(classifyTotalScore(totalScore))
      } else {
        const errText = await res.text()
        setError(`Eroare ${res.status}: ${errText}`)
      }
    } catch {
      setError('Eroare la conectare.')
    }

    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#1e1e1e] px-4 py-10 text-[#cc6169]">
      <div className="max-w-xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-center">Verifică dacă datele tale au fost compromise</h1>

        <div className="flex flex-col gap-4">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Introdu adresa de email"
            className="p-3 border border-gray-300 dark:border-gray-600 rounded dark:bg-[#1e1e1e] dark:text-white"
          />
          <button
            onClick={handleCheck}
            disabled={loading || !email}
            className="bg-[#cc6169] hover:bg-[#b2515b] text-white py-2 rounded"
          >
            {loading ? 'Verificare...' : 'Verifică'}
          </button>
        </div>

        {error && <p className="text-red-500">{error}</p>}

        {results && (
          <div className="mt-6 space-y-4">
            {results.length === 0 ? (
              <p className="text-green-600">✅ Adresa nu apare în nicio scurgere de date cunoscută.</p>
            ) : (
              <>
                <p className="font-bold mb-2">Adresa a fost compromisă în:</p>
                <ul className="space-y-4">
                  {results.map((breach, index) => {
                    const title = breach?.Title || breach?.Name || 'necunoscut'
                    const domain = breach?.Domain || 'necunoscut'
                    const breachDate = breach?.BreachDate || 'necunoscut'
                    const pwnCount =
                      typeof breach?.PwnCount === 'number'
                        ? breach.PwnCount.toLocaleString()
                        : 'necunoscut'
                    const dataClasses = breach?.DataClasses || []
                    const score = getRiskScore(dataClasses)
                    const description = breach?.Description || 'Fără descriere'
                    const logo = breach?.LogoPath

                    return (
                      <li key={index} className="border border-[#cc6169] p-4 rounded dark:bg-[#2a2a2a]">
                        <div className="flex items-center gap-4">
                          {logo && (
                            <img
                              src={logo}
                              alt={title}
                              className="w-12 h-12 object-contain"
                            />
                          )}
                          <div>
                            <p className="text-lg font-semibold">{title}</p>
                            <p className="text-sm text-gray-400">{domain}</p>
                          </div>
                        </div>
                        <p className="text-sm mt-2 text-gray-400">Data breșei: {breachDate}</p>
                        <p className="text-sm mt-1 text-gray-400">Conturi afectate: {pwnCount}</p>
                        <p className="text-sm mt-1">Tipuri de date: {dataClasses.join(', ') || 'necunoscut'}</p>
                        <p className="text-sm mt-1">Scor risc: {score}</p>
                        <div
                          className="text-sm mt-2 text-gray-300"
                          dangerouslySetInnerHTML={{ __html: description }}
                        />
                      </li>
                    )
                  })}
                </ul>
                <div className="mt-4 font-bold text-center">
                  Nivel general de risc: <span className="underline">{riskLevel}</span>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </main>
  )
}