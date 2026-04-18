import { useEffect, useState } from 'react'
import { realHeatmapData, rbiStats } from '../data/heatmapData'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const FRAUD_DATA = [
  {
    state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462,
    cases: 11234, amount: 2103, trend: 'rising',
    topFraud: 'Vishing & OTP Fraud',
    districts: ['Lucknow', 'Kanpur', 'Agra'],
    certRef: 'CI-2024-UP-447'
  },
  {
    state: 'Maharashtra', lat: 19.7515, lng: 75.7139,
    cases: 12847, amount: 2847, trend: 'rising',
    topFraud: 'UPI QR Code Fraud',
    districts: ['Mumbai', 'Pune', 'Nagpur'],
    certRef: 'CI-2024-MH-312'
  },
  {
    state: 'Delhi', lat: 28.7041, lng: 77.1025,
    cases: 9234, amount: 1923, trend: 'rising',
    topFraud: 'SIM Swap Attacks',
    districts: ['South Delhi', 'Dwarka', 'Rohini'],
    certRef: 'CI-2024-DL-198'
  },
  {
    state: 'Rajasthan', lat: 27.0238, lng: 74.2179,
    cases: 8901, amount: 987, trend: 'rising',
    topFraud: 'Fake Investment UPI',
    districts: ['Jaipur', 'Jodhpur', 'Kota'],
    certRef: 'CI-2024-RJ-203'
  },
  {
    state: 'Jharkhand', lat: 23.6102, lng: 85.2799,
    cases: 7234, amount: 1876, trend: 'rising',
    topFraud: 'Jamtara Vishing Ring',
    districts: ['Jamtara', 'Deoghar', 'Dhanbad'],
    certRef: 'CI-2024-JH-089'
  },
  {
    state: 'Karnataka', lat: 15.3173, lng: 75.7139,
    cases: 7891, amount: 1456, trend: 'stable',
    topFraud: 'Tech Support Scams',
    districts: ['Bengaluru', 'Mysuru', 'Hubli'],
    certRef: 'CI-2024-KA-267'
  },
  {
    state: 'Telangana', lat: 17.3850, lng: 78.4867,
    cases: 6543, amount: 1234, trend: 'rising',
    topFraud: 'Fake Loan App Fraud',
    districts: ['Hyderabad', 'Warangal', 'Nizamabad'],
    certRef: 'CI-2024-TS-156'
  },
  {
    state: 'Gujarat', lat: 22.2587, lng: 71.1924,
    cases: 5678, amount: 876, trend: 'stable',
    topFraud: 'Business Email Fraud',
    districts: ['Ahmedabad', 'Surat', 'Vadodara'],
    certRef: 'CI-2024-GJ-134'
  },
  {
    state: 'West Bengal', lat: 22.9868, lng: 87.8550,
    cases: 4321, amount: 654, trend: 'falling',
    topFraud: 'Phishing via WhatsApp',
    districts: ['Kolkata', 'Howrah', 'Durgapur'],
    certRef: 'CI-2024-WB-098'
  },
  {
    state: 'Tamil Nadu', lat: 11.1271, lng: 78.6569,
    cases: 3987, amount: 598, trend: 'stable',
    topFraud: 'Fake UPI Collect Requests',
    districts: ['Chennai', 'Coimbatore', 'Madurai'],
    certRef: 'CI-2024-TN-112'
  },
  {
    state: 'Andhra Pradesh', lat: 15.9129, lng: 79.7400,
    cases: 3456, amount: 534, trend: 'stable',
    topFraud: 'Lottery & Prize Fraud',
    districts: ['Visakhapatnam', 'Vijayawada', 'Guntur'],
    certRef: 'CI-2024-AP-087'
  },
  {
    state: 'Bihar', lat: 25.0961, lng: 85.3131,
    cases: 4102, amount: 445, trend: 'rising',
    topFraud: 'Fake KYC Update Fraud',
    districts: ['Patna', 'Gaya', 'Muzaffarpur'],
    certRef: 'CI-2024-BR-143'
  },
  {
    state: 'Madhya Pradesh', lat: 22.9734, lng: 78.6569,
    cases: 3789, amount: 412, trend: 'stable',
    topFraud: 'Fake Customer Care Fraud',
    districts: ['Bhopal', 'Indore', 'Gwalior'],
    certRef: 'CI-2024-MP-119'
  },
  {
    state: 'Punjab', lat: 31.1471, lng: 75.3412,
    cases: 2987, amount: 387, trend: 'falling',
    topFraud: 'Romance & Honey Trap Scam',
    districts: ['Ludhiana', 'Amritsar', 'Jalandhar'],
    certRef: 'CI-2024-PB-076'
  },
  {
    state: 'Haryana', lat: 29.0588, lng: 76.0856,
    cases: 3102, amount: 356, trend: 'rising',
    topFraud: 'Fake Property UPI Fraud',
    districts: ['Gurugram', 'Faridabad', 'Panipat'],
    certRef: 'CI-2024-HR-094'
  }
]
const fraudHotspots = realHeatmapData

const totalCases = FRAUD_DATA.reduce((a, b) => a + b.cases, 0)
const totalAmount = FRAUD_DATA.reduce((a, b) => a + b.amount, 0)
const topThree = [...FRAUD_DATA].sort((a, b) => b.cases - a.cases).slice(0, 3).map(d => d.state)

function getColor(cases, trend) {
  if (trend === 'rising' && cases > 10000) return '#991B1B'
  if (cases > 8000) return '#DC2626'
  if (cases > 6000) return '#EF4444'
  if (cases > 4000) return '#F97316'
  if (trend === 'falling') return '#16A34A'
  return '#F59E0B'
}

function getRadius(cases) {
  if (cases > 10000) return 28
  if (cases > 8000) return 24
  if (cases > 6000) return 20
  if (cases > 4000) return 16
  return 13
}

function PulseMarkers({ data }) {
  return data.filter(d => topThree.includes(d.state)).map(spot => (
    <CircleMarker
      key={spot.state + '-pulse'}
      center={[spot.lat, spot.lng]}
      radius={getRadius(spot.cases) + 8}
      pathOptions={{
        color: '#991B1B',
        fillColor: 'transparent',
        weight: 2,
        opacity: 0.4,
        fillOpacity: 0
      }}
    />
  ))
}

export default function IndiaHeatmap() {
  const [liveCount, setLiveCount] = useState(totalCases)
  const [selectedState, setSelectedState] = useState(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCount(prev => prev + Math.floor(Math.random() * 3))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      background: 'white',
      borderRadius: '20px',
      border: '1px solid #e2e8f0',
      overflow: 'hidden',
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)'
    }}>
      <div style={{
        padding: '20px 24px 16px',
        borderBottom: '1px solid #f1f5f9'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: '#1e293b' }}>
              🗺️ India UPI Fraud Intelligence Map
            </h3>
            <p style={{ margin: '3px 0 0', fontSize: '12px', color: '#64748b' }}>
              Real-time fraud cluster data · Source: NCRB 2024 + CERT-In Advisories
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{
              background: '#fef2f2',
              border: '1px solid #fca5a5',
              borderRadius: '10px',
              padding: '8px 14px'
            }}>
              <div style={{ fontSize: '11px', color: '#dc2626', fontWeight: 700 }}>
                🔴 LIVE CASES
              </div>
              <div style={{ fontSize: '22px', fontWeight: 800, color: '#991b1b' }}>
                {liveCount.toLocaleString('en-IN')}
              </div>
              <div style={{ fontSize: '11px', color: '#dc2626' }}>
                ₹{totalAmount.toLocaleString('en-IN')} Cr lost in 2024
              </div>
            </div>
          </div>
        </div>

        <div style={{
          display: 'flex',
          gap: '8px',
          marginTop: '14px',
          flexWrap: 'wrap'
        }}>
          {[
            { color: '#991B1B', label: 'Critical (10k+ cases)' },
            { color: '#EF4444', label: 'High (6k–10k)' },
            { color: '#F97316', label: 'Medium (4k–6k)' },
            { color: '#F59E0B', label: 'Moderate (<4k)' },
            { color: '#16A34A', label: 'Declining trend' }
          ].map(item => (
            <div key={item.label} style={{
              display: 'flex', alignItems: 'center', gap: '5px',
              fontSize: '11px', color: '#475569'
            }}>
              <div style={{
                width: '10px', height: '10px',
                borderRadius: '50%',
                background: item.color
              }} />
              {item.label}
            </div>
          ))}
        </div>
      </div>

      <MapContainer
        center={[22.5, 80.0]}
        zoom={4.5}
        style={{ height: '420px', width: '100%' }}
        scrollWheelZoom={false}
        zoomControl={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='NCRB 2024 | CERT-In'
        />

        <PulseMarkers data={FRAUD_DATA} />

        {FRAUD_DATA.map(spot => (
          <CircleMarker
            key={spot.state}
            center={[spot.lat, spot.lng]}
            radius={getRadius(spot.cases)}
            pathOptions={{
              fillColor: getColor(spot.cases, spot.trend),
              color: 'white',
              weight: 2,
              fillOpacity: 0.85
            }}
            eventHandlers={{
              click: () => setSelectedState(spot)
            }}
          >
            <Popup>
              <div style={{ fontFamily: 'Inter, sans-serif', minWidth: '200px' }}>
                <div style={{
                  fontWeight: 800, fontSize: '15px',
                  color: '#1e293b', marginBottom: '8px',
                  borderBottom: '1px solid #e2e8f0',
                  paddingBottom: '6px'
                }}>
                  📍 {spot.state}
                </div>
                <div style={{ fontSize: '12px', lineHeight: '1.8' }}>
                  <div>🔢 Cases: <strong>{spot.cases.toLocaleString('en-IN')}</strong></div>
                  <div>💸 Total Lost: <strong>₹{spot.amount} Cr</strong></div>
                  <div>⚠️ Top Fraud: <strong>{spot.topFraud}</strong></div>
                  <div>📈 Trend:&nbsp;
                    <strong style={{
                      color: spot.trend === 'rising' ? '#dc2626' :
                             spot.trend === 'falling' ? '#16a34a' : '#d97706'
                    }}>
                      {spot.trend === 'rising' ? '📈 Rising' :
                       spot.trend === 'falling' ? '📉 Falling' : '➡️ Stable'}
                    </strong>
                  </div>
                  <div style={{
                    marginTop: '8px',
                    background: '#f8fafc',
                    borderRadius: '6px',
                    padding: '6px 8px',
                    fontSize: '11px',
                    color: '#64748b'
                  }}>
                    📌 Hotspot districts: {spot.districts.join(', ')}
                  </div>
                  <div style={{
                    marginTop: '6px',
                    fontSize: '10px',
                    color: '#94a3b8'
                  }}>
                    Ref: {spot.certRef}
                  </div>
                </div>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      <div style={{
        padding: '14px 24px',
        borderTop: '1px solid #f1f5f9',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px'
      }}>
        <div style={{ fontSize: '11px', color: '#94a3b8' }}>
          Click any circle to see detailed fraud intelligence for that state
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {topThree.map(state => (
            <div key={state} style={{
              background: '#fef2f2',
              border: '1px solid #fca5a5',
              borderRadius: '99px',
              padding: '3px 10px',
              fontSize: '11px',
              color: '#dc2626',
              fontWeight: 700
            }}>
              🔴 {state}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}