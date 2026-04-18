import { useEffect, useState } from 'react'
import axios from 'axios'

export default function LiveFeed() {
  const [transactions, setTransactions] = useState([])

  const fetchFeed = () => {
    axios.get('http://localhost:5000/api/fraud/live-feed')
      .then(r => setTransactions(r.data))
      .catch(console.error)
  }

  useEffect(() => {
    fetchFeed()
    const interval = setInterval(fetchFeed, 4000)
    return () => clearInterval(interval)
  }, [])

  const verdictColor = v => v === 'HIGH' ? '#ef4444' : v === 'MEDIUM' ? '#f59e0b' : '#22c55e'
  const verdictBg = v => v === 'HIGH' ? '#fef2f2' : v === 'MEDIUM' ? '#fffbeb' : '#f0fdf4'

  return (
    <div style={{
      background: 'white', borderRadius: '20px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      overflow: 'hidden'
    }}>
      <div style={{
        padding: '20px 24px 16px', borderBottom: '1px solid #f1f5f9',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 800, color: '#1e293b' }}>
            📡 Live Transaction Feed
          </h3>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>
            Real-time monitoring — refreshes every 4 seconds
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{
            width: '7px', height: '7px', background: '#22c55e',
            borderRadius: '50%', animation: 'pulse 2s infinite'
          }} />
          <span style={{ fontSize: '11px', color: '#22c55e', fontWeight: 700 }}>LIVE</span>
        </div>
      </div>

      <div style={{ padding: '12px 24px 20px', maxHeight: '320px', overflowY: 'auto' }}>
        {transactions.map((txn, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '10px 14px', borderRadius: '12px', marginBottom: '6px',
            background: verdictBg(txn.verdict),
            border: `1px solid ${verdictColor(txn.verdict)}22`,
            transition: 'all 0.3s'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: verdictColor(txn.verdict),
                flexShrink: 0
              }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '12px', color: '#1e293b' }}>
                  {txn.id}
                </div>
                <div style={{ fontSize: '10px', color: '#94a3b8' }}>
                  {txn.city} · {txn.time}
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 800, fontSize: '13px', color: '#1e293b' }}>
                ₹{txn.amount.toLocaleString()}
              </div>
              <div style={{
                fontSize: '10px', fontWeight: 800,
                color: verdictColor(txn.verdict)
              }}>
                {txn.verdict} · {txn.risk_score}/100
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}