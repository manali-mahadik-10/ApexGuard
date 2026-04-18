import { useEffect, useState } from 'react'
import axios from 'axios'

const severityConfig = {
  CRITICAL: { color: '#dc2626', bg: '#fef2f2', border: '#fecaca' },
  HIGH: { color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
  MEDIUM: { color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
}

export default function RuleEngine({ triggeredRules }) {
  const [allRules, setAllRules] = useState([])

  useEffect(() => {
    axios.get('http://localhost:5000/api/rules/all')
      .then(r => setAllRules(r.data))
      .catch(console.error)
  }, [])

  const triggeredIds = (triggeredRules || []).map(r => r.rule_id)

  return (
    <div style={{
      background: 'white', borderRadius: '20px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      overflow: 'hidden'
    }}>
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid #f1f5f9',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 800, color: '#1e293b' }}>
            ⚡ Detection Rule Engine
          </h3>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>
            IF-THEN rules firing in real-time — sourced from CERT-In advisories
          </p>
        </div>
        <div style={{
          background: triggeredIds.length > 0 ? '#fef2f2' : '#f0fdf4',
          border: `1px solid ${triggeredIds.length > 0 ? '#fecaca' : '#bbf7d0'}`,
          borderRadius: '99px', padding: '4px 14px'
        }}>
          <span style={{
            fontSize: '12px', fontWeight: 700,
            color: triggeredIds.length > 0 ? '#dc2626' : '#16a34a'
          }}>
            {triggeredIds.length > 0 ? `🚨 ${triggeredIds.length} RULES FIRED` : '✅ ALL CLEAR'}
          </span>
        </div>
      </div>

      <div style={{ padding: '16px 24px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {allRules.map(rule => {
          const fired = triggeredIds.includes(rule.id)
          const cfg = severityConfig[rule.severity] || severityConfig.MEDIUM

          return (
            <div key={rule.id} style={{
              borderRadius: '14px', padding: '14px 16px',
              border: fired ? `2px solid ${cfg.border}` : '1.5px solid #f1f5f9',
              background: fired ? cfg.bg : '#fafafa',
              transition: 'all 0.3s',
              transform: fired ? 'scale(1.01)' : 'scale(1)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '8px', height: '8px', borderRadius: '50%',
                    background: fired ? cfg.color : '#cbd5e1',
                    boxShadow: fired ? `0 0 8px ${cfg.color}` : 'none',
                    animation: fired ? 'pulse 1.5s infinite' : 'none'
                  }} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '13px', color: fired ? cfg.color : '#475569' }}>
                      {rule.id} — {rule.name}
                      {fired && <span style={{ marginLeft: '8px', fontSize: '11px' }}>⚡ TRIGGERED</span>}
                    </div>
                    <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '1px' }}>
                      {rule.description}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    background: cfg.bg, border: `1px solid ${cfg.border}`,
                    borderRadius: '6px', padding: '2px 8px',
                    fontSize: '10px', fontWeight: 700, color: cfg.color
                  }}>
                    {rule.severity}
                  </div>
                  {fired && (
                    <div style={{ fontSize: '11px', color: cfg.color, fontWeight: 700, marginTop: '3px' }}>
                      +{rule.score_addition} risk
                    </div>
                  )}
                </div>
              </div>
              {fired && (
                <div style={{
                  marginTop: '8px', fontSize: '10px', color: '#94a3b8',
                  borderTop: `1px solid ${cfg.border}`, paddingTop: '6px'
                }}>
                  📋 {rule.cert_in_ref}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}