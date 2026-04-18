import { useState } from 'react'
import LandingPage from './components/LandingPage'
import AttackTree from './components/AttackTree'
import RiskScorer from './components/RiskScorer'
import SHAPChart from './components/SHAPChart'
import RuleEngine from './components/RuleEngine'
import FraudDNA from './components/FraudDNA'
import FraudReplay from './components/FraudReplay'
import IndiaHeatmap from './components/IndiaHeatmap'
import LiveFeed from './components/LiveFeed'

function Dashboard() {
  const [view, setView] = useState('analyst')
  const [result, setResult] = useState(null)

  return (
    <div style={{
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      background: 'linear-gradient(135deg, #f0f4ff 0%, #fafbff 50%, #f0f9ff 100%)',
      minHeight: '100vh', color: '#1e293b'
    }}>

      {/* HEADER */}
      <header style={{
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(226,232,240,0.8)',
        padding: '0 40px', height: '70px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100,
        boxShadow: '0 1px 20px rgba(0,0,0,0.06)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px', height: '42px',
            background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
            borderRadius: '12px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '22px',
            boxShadow: '0 4px 15px rgba(37,99,235,0.35)'
          }}>🛡️</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '20px', color: '#1e293b', letterSpacing: '-0.5px' }}>
              Apex<span style={{ color: '#2563EB' }}>Guard</span>
            </div>
            <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600, letterSpacing: '1px' }}>
              UPI FRAUD INTELLIGENCE PLATFORM
            </div>
          </div>
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          background: '#f0fdf4', border: '1px solid #bbf7d0',
          padding: '6px 16px', borderRadius: '99px'
        }}>
          <div style={{
            width: '8px', height: '8px', background: '#22c55e',
            borderRadius: '50%', animation: 'pulse 2s infinite'
          }} />
          <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: 700 }}>LIVE MONITORING</span>
        </div>

        <div style={{ background: '#f1f5f9', borderRadius: '14px', padding: '5px', display: 'flex', gap: '4px' }}>
          {[
            { key: 'analyst', label: '🔍 Analyst View' },
            { key: 'victim', label: '📱 User Warning' }
          ].map(v => (
            <button key={v.key} onClick={() => setView(v.key)} style={{
              padding: '8px 22px', borderRadius: '10px', border: 'none', cursor: 'pointer',
              background: view === v.key
                ? (v.key === 'analyst'
                  ? 'linear-gradient(135deg, #2563EB, #1D4ED8)'
                  : 'linear-gradient(135deg, #ef4444, #dc2626)')
                : 'transparent',
              color: view === v.key ? 'white' : '#64748b',
              fontWeight: 700, fontSize: '13px', transition: 'all 0.25s',
              boxShadow: view === v.key ? '0 4px 12px rgba(37,99,235,0.3)' : 'none'
            }}>{v.label}</button>
          ))}
        </div>
      </header>

      {/* STATS BAR */}
      <div style={{
        background: 'white', borderBottom: '1px solid #f1f5f9',
        padding: '14px 40px', display: 'flex', gap: '48px', alignItems: 'center'
      }}>
        {[
          { label: 'Transactions Monitored', value: '5,90,540', color: '#2563EB', icon: '📊' },
          { label: 'Frauds Blocked Today', value: '1,247', color: '#ef4444', icon: '🛑' },
          { label: 'Amount Saved', value: '₹4.2 Cr', color: '#22c55e', icon: '💰' },
          { label: 'Model AUC Score', value: '0.896', color: '#3b82f6', icon: '🎯' },
          { label: 'Data Source', value: 'IEEE-CIS Real', color: '#f59e0b', icon: '🏛️' },
        ].map(stat => (
          <div key={stat.label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '22px' }}>{stat.icon}</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: '17px', color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600 }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ANALYST VIEW */}
      {view === 'analyst' && (
        <div style={{ padding: '28px 40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Row 1 — Attack Tree full width */}
          <AttackTree />

          {/* Row 2 — Risk Scorer + Rule Engine */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <RiskScorer onResult={setResult} />
            <RuleEngine triggeredRules={result?.triggered_rules} />
          </div>

          {/* Row 3 — SHAP Chart + Fraud DNA — only appears after scoring */}
          {result && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <SHAPChart
                shapData={result.shap_explanation}
                riskScore={result.risk_score}
                verdict={result.verdict}
              />
              <FraudDNA dnaData={result.fraud_dna} />
            </div>
          )}

          {/* Row 4 — Fraud Replay + Live Feed */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <FraudReplay />
            <LiveFeed />
          </div>

          {/* Row 5 — India Heatmap full width */}
          <IndiaHeatmap />

        </div>
      )}

      {/* VICTIM / USER WARNING VIEW */}
      {view === 'victim' && (
        <div style={{ maxWidth: '420px', margin: '40px auto', padding: '0 16px' }}>
          <div style={{
            background: result
              ? (result.verdict === 'HIGH' ? '#fef2f2' : result.verdict === 'MEDIUM' ? '#fffbeb' : '#f0fdf4')
              : '#f8fafc',
            border: `2px solid ${result
              ? (result.verdict === 'HIGH' ? '#ef4444' : result.verdict === 'MEDIUM' ? '#f59e0b' : '#22c55e')
              : '#e2e8f0'}`,
            borderRadius: '24px', padding: '32px', textAlign: 'center'
          }}>
            <div style={{ fontSize: '52px', marginBottom: '12px' }}>
              {result
                ? (result.verdict === 'HIGH' ? '🚨' : result.verdict === 'MEDIUM' ? '⚠️' : '✅')
                : '🔍'}
            </div>
            <h2 style={{
              fontWeight: 800, fontSize: '22px', margin: '0 0 8px 0',
              color: result
                ? (result.verdict === 'HIGH' ? '#dc2626' : result.verdict === 'MEDIUM' ? '#d97706' : '#16a34a')
                : '#64748b'
            }}>
              {result
                ? (result.verdict === 'HIGH' ? 'HIGH FRAUD RISK'
                  : result.verdict === 'MEDIUM' ? 'SUSPICIOUS ACTIVITY'
                  : 'LOOKS SAFE')
                : 'Awaiting Transaction'}
            </h2>

            {result && (
              <>
                <div style={{
                  background: '#e2e8f0', borderRadius: '99px',
                  height: '12px', margin: '16px 0', overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${result.risk_score}%`, height: '100%',
                    background: result.verdict === 'HIGH' ? '#ef4444'
                      : result.verdict === 'MEDIUM' ? '#f59e0b' : '#22c55e',
                    borderRadius: '99px', transition: 'width 1s ease'
                  }} />
                </div>
                <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 16px 0' }}>
                  Risk Score: {result.risk_score}/100
                </p>
                <p style={{ fontSize: '11px', color: '#94a3b8', margin: '0 0 16px 0' }}>
                  Powered by IEEE-CIS Real Dataset · AUC 0.896
                </p>

                {result.triggered_rules?.length > 0 && (
                  <div style={{ textAlign: 'left', marginBottom: '16px' }}>
                    <p style={{ fontWeight: 700, fontSize: '13px', margin: '0 0 8px 0' }}>
                      🔍 Why we flagged this:
                    </p>
                    {result.triggered_rules.map(rule => (
                      <div key={rule.rule_id} style={{
                        background: 'white', borderRadius: '10px',
                        padding: '10px 14px', marginBottom: '6px',
                        fontSize: '12px', color: '#374151', fontWeight: 600
                      }}>⚡ {rule.description}</div>
                    ))}
                  </div>
                )}

                {result.verdict === 'HIGH' && (
                  <button style={{
                    background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
                    color: 'white', border: 'none', borderRadius: '14px',
                    padding: '14px 28px', fontSize: '15px', fontWeight: 800,
                    width: '100%', cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(220,38,38,0.35)'
                  }}>
                    🛑 Stop — Call Your Bank Now
                  </button>
                )}
              </>
            )}

            {!result && (
              <p style={{ color: '#94a3b8', fontSize: '13px', marginTop: '12px' }}>
                Switch to Analyst View, score a transaction, then come back here to see the user-facing warning.
              </p>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.4); }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }
      `}</style>
    </div>
  )
}

export default function App() {
  const [showDashboard, setShowDashboard] = useState(false)

  if (showDashboard) {
    return <Dashboard />
  }

  return <LandingPage onEnterDashboard={() => setShowDashboard(true)} />
}