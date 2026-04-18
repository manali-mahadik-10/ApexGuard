import { useState } from 'react'
import axios from 'axios'

export default function RiskScorer({ onResult }) {
  const [form, setForm] = useState({
    amount: 15000,
    hour: 23,
    txn_count_60s: 3,
    new_device: true,
    beneficiary_age_mins: 4,
    location_jump: false,
    avg_amount_30d: 3000
  })
  const [loading, setLoading] = useState(false)

  const handleScore = async () => {
    setLoading(true)
    try {
      const res = await axios.post('http://localhost:5000/api/fraud/score', form)
      onResult(res.data)
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  const fields = [
    { key: 'amount', label: 'Transaction Amount (₹)', type: 'number', min: 0 },
    { key: 'hour', label: 'Hour of Day (0-23)', type: 'number', min: 0, max: 23 },
    { key: 'txn_count_60s', label: 'Transactions in last 60 sec', type: 'number', min: 0 },
    { key: 'beneficiary_age_mins', label: 'Beneficiary age (mins)', type: 'number', min: 0 },
    { key: 'avg_amount_30d', label: 'Avg transaction (30 days ₹)', type: 'number', min: 0 },
  ]

  const toggles = [
    { key: 'new_device', label: 'New/Unknown Device' },
    { key: 'location_jump', label: 'Location Jump Detected' },
  ]

  return (
    <div style={{
      background: 'white', borderRadius: '20px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      overflow: 'hidden'
    }}>
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid #f1f5f9' }}>
        <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 800, color: '#1e293b' }}>
          🎯 Live Transaction Risk Scorer
        </h3>
        <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>
          Enter transaction details to get instant AI-powered risk assessment
        </p>
      </div>

      <div style={{ padding: '20px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
          {fields.map(f => (
            <div key={f.key}>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', display: 'block', marginBottom: '4px' }}>
                {f.label}
              </label>
              <input
                type={f.type}
                value={form[f.key]}
                min={f.min} max={f.max}
                onChange={e => setForm({ ...form, [f.key]: parseFloat(e.target.value) || 0 })}
                style={{
                  width: '100%', padding: '8px 12px',
                  borderRadius: '10px', border: '1.5px solid #e2e8f0',
                  fontSize: '13px', fontWeight: 600, color: '#1e293b',
                  outline: 'none', transition: 'border 0.2s',
                  boxSizing: 'border-box'
                }}
                onFocus={e => e.target.style.borderColor = '#6366f1'}
                onBlur={e => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
          {toggles.map(t => (
            <div key={t.key} onClick={() => setForm({ ...form, [t.key]: !form[t.key] })}
              style={{
                flex: 1, padding: '10px 16px',
                borderRadius: '12px', cursor: 'pointer',
                border: `2px solid ${form[t.key] ? '#6366f1' : '#e2e8f0'}`,
                background: form[t.key] ? '#f0f4ff' : '#f8fafc',
                display: 'flex', alignItems: 'center', gap: '8px',
                transition: 'all 0.2s'
              }}>
              <div style={{
                width: '18px', height: '18px', borderRadius: '50%',
                background: form[t.key] ? '#6366f1' : '#e2e8f0',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s'
              }}>
                {form[t.key] && <span style={{ color: 'white', fontSize: '10px' }}>✓</span>}
              </div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: form[t.key] ? '#6366f1' : '#64748b' }}>
                {t.label}
              </span>
            </div>
          ))}
        </div>

        <button onClick={handleScore} disabled={loading} style={{
          width: '100%', padding: '13px',
          background: loading ? '#94a3b8' : 'linear-gradient(135deg, #6366f1, #3b82f6)',
          color: 'white', border: 'none', borderRadius: '12px',
          fontSize: '14px', fontWeight: 800, cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: '0 4px 15px rgba(99,102,241,0.35)',
          transition: 'all 0.2s', letterSpacing: '0.5px'
        }}>
          {loading ? '⏳ Analysing...' : '⚡ ANALYSE TRANSACTION'}
        </button>
      </div>
    </div>
  )
}