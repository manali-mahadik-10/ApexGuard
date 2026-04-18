import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from 'recharts'

export default function SHAPChart({ shapData, riskScore, verdict }) {
  if (!shapData || shapData.length === 0) return null

  const verdictColor = verdict === 'HIGH' ? '#ef4444' : verdict === 'MEDIUM' ? '#f59e0b' : '#22c55e'
  const verdictBg = verdict === 'HIGH' ? '#fef2f2' : verdict === 'MEDIUM' ? '#fffbeb' : '#f0fdf4'
  const verdictIcon = verdict === 'HIGH' ? '🚨' : verdict === 'MEDIUM' ? '⚠️' : '✅'

  const data = shapData.map(item => ({
    feature: item.feature,
    impact: item.impact,
    value: item.value
  }))

  return (
    <div style={{
      background: 'white', borderRadius: '20px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      overflow: 'hidden'
    }}>
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid #f1f5f9' }}>
        <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 800, color: '#1e293b' }}>
          🧠 Explainable AI — Why This Was Flagged
        </h3>
        <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>
          SHAP values showing exact feature contribution to risk score
        </p>
      </div>

      {/* Risk Score Hero */}
      <div style={{
        margin: '20px 24px 0',
        background: verdictBg,
        border: `2px solid ${verdictColor}`,
        borderRadius: '16px', padding: '16px 20px',
        display: 'flex', alignItems: 'center', gap: '16px'
      }}>
        <div style={{ fontSize: '36px' }}>{verdictIcon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: '13px', color: verdictColor, marginBottom: '6px' }}>
            RISK VERDICT: {verdict} RISK
          </div>
          <div style={{ background: '#e2e8f0', borderRadius: '99px', height: '10px', overflow: 'hidden' }}>
            <div style={{
              width: `${riskScore}%`, height: '100%',
              background: `linear-gradient(90deg, ${verdictColor}, ${verdictColor}cc)`,
              borderRadius: '99px', transition: 'width 1.2s ease'
            }} />
          </div>
          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px', fontWeight: 600 }}>
            Risk Score: {riskScore}/100
          </div>
        </div>
      </div>

      {/* SHAP Bar Chart */}
      <div style={{ padding: '16px 24px 20px' }}>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} layout="vertical" margin={{ left: 10, right: 40, top: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} />
            <YAxis
              type="category" dataKey="feature"
              tick={{ fontSize: 10, fill: '#475569', fontWeight: 600 }}
              width={130}
            />
            <Tooltip
              formatter={(val, name, props) => [
                `${val > 0 ? '+' : ''}${val} risk impact`,
                props.payload.value
              ]}
              contentStyle={{
                borderRadius: '12px', border: '1px solid #e2e8f0',
                fontSize: '12px', fontWeight: 600
              }}
            />
            <Bar dataKey="impact" radius={[0, 6, 6, 0]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.impact > 0 ? '#ef4444' : '#22c55e'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}