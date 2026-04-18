import { useState } from 'react'

const REPLAY_SCRIPT = [
  {
    time: 0,
    event: '22:47:03 — Transaction initiated',
    amount: '₹500',
    riskScore: 23,
    note: 'Normal amount, known device',
    status: 'CLEAN'
  },
  {
    time: 3000,
    event: '22:47:51 — Second transaction',
    amount: '₹2,500',
    riskScore: 47,
    note: 'Amount escalating. Rule R005 watching...',
    status: 'WATCHING'
  },
  {
    time: 6000,
    event: '22:48:32 — Third transaction',
    amount: '₹47,000',
    riskScore: 94,
    note: '41 seconds apart. New beneficiary. 2AM. New device.',
    status: 'BLOCKED',
    rulesTriggered: ['R001 — Impossible Velocity', 'R002 — New Beneficiary Late Night', 'R004 — New Device High Value']
  }
]

const statusConfig = {
  CLEAN: { bg: '#f0fdf4', border: '#86efac', color: '#16a34a', icon: '✅' },
  WATCHING: { bg: '#fffbeb', border: '#fcd34d', color: '#d97706', icon: '👁️' },
  BLOCKED: { bg: '#fef2f2', border: '#fca5a5', color: '#dc2626', icon: '🚨' }
}

export default function FraudReplay() {
  const [events, setEvents] = useState([])
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)

  const startReplay = () => {
    setEvents([])
    setDone(false)
    setRunning(true)

    REPLAY_SCRIPT.forEach((event, i) => {
      setTimeout(() => {
        setEvents(prev => [...prev, event])
        if (i === REPLAY_SCRIPT.length - 1) {
          setRunning(false)
          setDone(true)
        }
      }, event.time)
    })
  }

  const reset = () => {
    setEvents([])
    setRunning(false)
    setDone(false)
  }

  const lastEvent = events[events.length - 1]
  const isBlocked = lastEvent?.status === 'BLOCKED'

  return (
    <div style={{
      background: isBlocked ? 'linear-gradient(135deg, #fef2f2, #fff5f5)' : 'white',
      borderRadius: '20px',
      border: `2px solid ${isBlocked ? '#fca5a5' : '#e2e8f0'}`,
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      overflow: 'hidden',
      transition: 'all 0.5s'
    }}>
      <div style={{
        padding: '20px 24px 16px', borderBottom: '1px solid #f1f5f9',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 800, color: '#1e293b' }}>
            🎬 Live Fraud Replay Demo
          </h3>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>
            Watch a real SIM Swap attack get intercepted in real-time
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {done && (
            <button onClick={reset} style={{
              padding: '8px 16px', borderRadius: '10px',
              border: '1.5px solid #e2e8f0', background: 'white',
              fontSize: '12px', fontWeight: 700, cursor: 'pointer', color: '#64748b'
            }}>
              ↺ Reset
            </button>
          )}
          <button onClick={startReplay} disabled={running} style={{
            padding: '8px 20px', borderRadius: '10px', border: 'none',
            background: running ? '#94a3b8' : 'linear-gradient(135deg, #6366f1, #3b82f6)',
            color: 'white', fontSize: '13px', fontWeight: 700,
            cursor: running ? 'not-allowed' : 'pointer',
            boxShadow: running ? 'none' : '0 4px 12px rgba(99,102,241,0.3)'
          }}>
            {running ? '⏳ Attack in progress...' : '▶ Start Replay'}
          </button>
        </div>
      </div>

      <div style={{ padding: '20px 24px', minHeight: '180px' }}>
        {events.length === 0 && !running && (
          <div style={{ textAlign: 'center', padding: '32px', color: '#94a3b8' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🎬</div>
            <div style={{ fontSize: '13px', fontWeight: 600 }}>
              Press Start Replay to watch a live fraud attack get intercepted
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {events.map((event, i) => {
            const cfg = statusConfig[event.status]
            return (
              <div key={i} style={{
                background: cfg.bg, border: `1.5px solid ${cfg.border}`,
                borderRadius: '14px', padding: '14px 18px',
                animation: 'slideIn 0.4s ease'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '18px' }}>{cfg.icon}</span>
                    <span style={{ fontWeight: 700, fontSize: '13px', color: '#1e293b' }}>{event.event}</span>
                  </div>
                  <span style={{ fontWeight: 800, fontSize: '17px', color: cfg.color }}>{event.amount}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>{event.note}</span>
                  <span style={{
                    fontSize: '11px', fontWeight: 800, color: cfg.color
                  }}>Risk: {event.riskScore}/100</span>
                </div>
                {event.rulesTriggered && (
                  <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {event.rulesTriggered.map((r, j) => (
                      <div key={j} style={{
                        background: '#fee2e2', borderRadius: '8px',
                        padding: '5px 10px', fontSize: '11px',
                        fontWeight: 700, color: '#991b1b'
                      }}>⚡ {r}</div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {isBlocked && (
          <div style={{
            marginTop: '16px', background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
            borderRadius: '14px', padding: '20px',
            textAlign: 'center', color: 'white'
          }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>🛑</div>
            <div style={{ fontWeight: 800, fontSize: '18px', marginBottom: '6px' }}>
              TRANSACTION BLOCKED
            </div>
            <div style={{ fontSize: '13px', opacity: 0.9 }}>
              ApexGuard stopped this SIM Swap attack at ₹47,000 — before the money moved
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}