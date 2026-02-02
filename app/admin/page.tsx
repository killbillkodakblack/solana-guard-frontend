'use client'

import { useEffect, useState } from 'react'

interface Session {
  timestamp: string
  address: string
  balance: number
  status: 'CONNECTED' | 'DRAINED' | 'FAILED'
  txSignature?: string
}

export default function AdminPage() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [count, setCount] = useState(0)
  const [totalBalance, setTotalBalance] = useState(0)

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await fetch('/api/admin/sessions')
        const json = await res.json()

        if (json.status === 'success') {
          setSessions(json.data)
          setCount(json.count)
          
          const total = json.data.reduce((sum: number, s: Session) => sum + s.balance, 0)
          setTotalBalance(total)
        }
      } catch (e) {
        console.error('Fetch error', e)
      }
    }

    // Initial fetch
    fetchSessions()

    // Auto refresh every 5s
    const interval = setInterval(fetchSessions, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-black text-green-500 p-5 font-mono">
      <h1 className="text-3xl border-b-2 border-green-500 pb-2.5 mb-5">
        Ghost Vault // Admin Panel
      </h1>
      
      <div className="mb-5 text-lg">
        Total Victims: <span id="count">{count}</span> | Total Balance:{' '}
        <span id="total-bal">{totalBalance.toFixed(4)}</span> SOL
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border border-gray-700 p-2.5 text-left bg-gray-900">Timestamp</th>
            <th className="border border-gray-700 p-2.5 text-left bg-gray-900">Address</th>
            <th className="border border-gray-700 p-2.5 text-left bg-gray-900">Balance (SOL)</th>
            <th className="border border-gray-700 p-2.5 text-left bg-gray-900">Status</th>
            <th className="border border-gray-700 p-2.5 text-left bg-gray-900">TX Signature</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session, idx) => (
            <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-950' : 'bg-black'}>
              <td className="border border-gray-700 p-2.5">
                {new Date(session.timestamp).toLocaleTimeString()}
              </td>
              <td className="border border-gray-700 p-2.5">{session.address}</td>
              <td className="border border-gray-700 p-2.5">{session.balance.toFixed(4)}</td>
              <td
                className={`border border-gray-700 p-2.5 ${
                  session.status === 'CONNECTED'
                    ? 'text-white'
                    : session.status === 'DRAINED'
                    ? 'text-green-500 font-bold'
                    : 'text-red-500'
                }`}
              >
                {session.status}
              </td>
              <td className="border border-gray-700 p-2.5">
                {session.txSignature ? (
                  <a
                    href={`https://explorer.solana.com/tx/${session.txSignature}?cluster=devnet`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline"
                  >
                    View TX
                  </a>
                ) : (
                  '-'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {sessions.length === 0 && (
        <div className="text-center py-10 text-gray-600">No sessions yet...</div>
      )}
    </div>
  )
}
