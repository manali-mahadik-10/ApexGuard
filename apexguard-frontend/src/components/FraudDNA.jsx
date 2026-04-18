export default function FraudDNA({ dnaData }) {
  if (!dnaData) return null

  const { fraud_type, patterns_detected, match_confidence, cert_in_corpus_matches } = dnaData

  const patternIcons = {
    'Late Night Attack': '🌙',
    'High Velocity Burst': '⚡',
    'Device Anomaly': '📱',
    'Geographic Jump': '📍',
    'Fresh Beneficiary': '👤',
    'Escalating Amount': '📈'
  }

  return (
    <div style={{
      background: 'white', borderRadius: '20px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      overflow: 'hidden'
    }}>
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid #f1f5f9' }}>
        <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 800, color: '#1e293b' }}>
          🧬 Fraud DNA Fingerprint
        </h3>
        <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>
          Unique attack signature matched against CERT-In corpus
        </p>
      </div>

      <div style={{ padding: '20px 24px' }}>
        {/* Fraud Type */}
        <div style={{
          background: 'linear-gradient(135deg, #fef2f2, #fff5f5)',
          border: '2px solid #fecaca', borderRadius: '16px',
          padding: '16px 20px', marginBottom: '16px'
        }}>
          <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 700, marginBottom: '4px', letterSpacing: '1px' }}>
            FRAUD TYPE IDENTIFIED
          </div>
          <div style={{ fontWeight: 800, fontSize: '18px', color: '#dc2626' }}>
            {fraud_type}
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
            <div>
              <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600 }}>MATCH CONFIDENCE</div>
              <div style={{ fontWeight: 800, fontSize: '16px', color: '#dc2626' }}>{match_confidence}%</div>
            </div>
            <div>
              <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600 }}>CORPUS MATCHES</div>
              <div style={{ fontWeight: 800, fontSize: '16px', color: '#dc2626' }}>{cert_in_corpus_matches}</div>
            </div>
            <div>
              <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600 }}>PATTERNS FOUND</div>
              <div style={{ fontWeight: 800, fontSize: '16px', color: '#dc2626' }}>{patterns_detected.length}</div>
            </div>
          </div>
        </div>

        {/* Confidence bar */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>Pattern Match Confidence</span>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#dc2626' }}>{match_confidence}%</span>
          </div>
          <div style={{ background: '#f1f5f9', borderRadius: '99px', height: '8px', overflow: 'hidden' }}>
            <div style={{
              width: `${match_confidence}%`, height: '100%',
              background: 'linear-gradient(90deg, #ef4444, #dc2626)',
              borderRadius: '99px', transition: 'width 1s ease'
            }} />
          </div>
        </div>

        {/* Patterns */}
        <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', marginBottom: '8px', letterSpacing: '0.5px' }}>
          DETECTED PATTERNS
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {patterns_detected.length > 0 ? patterns_detected.map((p, i) => (
            <div key={i} style={{
              background: '#fef2f2', border: '1px solid #fecaca',
              borderRadius: '99px', padding: '5px 12px',
              fontSize: '12px', fontWeight: 700, color: '#dc2626',
              display: 'flex', alignItems: 'center', gap: '4px'
            }}>
              {patternIcons[p] || '⚠️'} {p}
            </div>
          )) : (
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>No suspicious patterns detected</div>
          )}
        </div>
      </div>
    </div>
  )
}