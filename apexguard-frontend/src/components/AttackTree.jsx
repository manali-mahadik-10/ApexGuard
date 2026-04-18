import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'

const attackFlows = [
  {
    id: 'sim_swap',
    name: 'SIM Swap Fraud',
    certIn: 'CI-2024-047',
    totalLoss: '₹2,847 Crore (2024)',
    color: '#ef4444',
    nodes: [
      { id: 1, label: 'Attacker gets victim number', type: 'start', detail: 'Via social engineering or data breach' },
      { id: 2, label: 'Calls telecom as victim', type: 'action', detail: 'Impersonates victim using leaked PAN/Aadhaar' },
      { id: 3, label: 'SIM reissued', type: 'exploit', detail: 'New SIM activated, old SIM deactivated' },
      { id: 4, label: 'OTP intercepted', type: 'exploit', detail: 'All OTPs now go to attacker' },
      { id: 5, label: 'UPI PIN reset', type: 'exploit', detail: 'Attacker resets UPI PIN using intercepted OTP' },
      { id: 6, label: '₹ Transferred to mule', type: 'impact', detail: 'Multiple rapid transactions to mule accounts' },
      { id: 7, label: 'Account drained', type: 'end', detail: 'Average loss: ₹1.2 Lakh per victim' }
    ],
    edges: [[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]],
    rules: ['R001 — Impossible Velocity', 'R002 — New Beneficiary Late Night', 'R004 — New Device High Value']
  },
  {
    id: 'vishing',
    name: 'Vishing Attack',
    certIn: 'CI-2024-089',
    totalLoss: '₹1,200 Crore (2024)',
    color: '#f59e0b',
    nodes: [
      { id: 1, label: 'Fake RBI/Bank call', type: 'start', detail: 'Spoofed caller ID appearing as bank' },
      { id: 2, label: 'Victim panicked', type: 'action', detail: '"Your account will be blocked in 2 hours"' },
      { id: 3, label: 'Screen share requested', type: 'exploit', detail: 'AnyDesk/TeamViewer installed by victim' },
      { id: 4, label: 'Credentials stolen', type: 'exploit', detail: 'Attacker watches victim enter UPI PIN' },
      { id: 5, label: 'Transfer initiated', type: 'impact', detail: 'While victim watches helplessly' },
      { id: 6, label: 'Mule account', type: 'end', detail: 'Money layered across 5-7 accounts in minutes' }
    ],
    edges: [[1,2],[2,3],[3,4],[4,5],[5,6]],
    rules: ['R002 — New Beneficiary Late Night', 'R005 — Escalating Pattern']
  },
  {
    id: 'fake_qr',
    name: 'Fake QR Code Fraud',
    certIn: 'CI-2024-156',
    totalLoss: '₹890 Crore (2024)',
    color: '#8b5cf6',
    nodes: [
      { id: 1, label: 'Fake QR placed over real', type: 'start', detail: 'Physical sticker at shops/petrol pumps' },
      { id: 2, label: 'Victim scans QR', type: 'action', detail: 'Believes paying legitimate merchant' },
      { id: 3, label: 'Payment to attacker', type: 'exploit', detail: 'UPI ID belongs to mule account' },
      { id: 4, label: 'Merchant unaware', type: 'impact', detail: 'No payment received, victim already gone' },
      { id: 5, label: 'Double loss', type: 'end', detail: 'Victim loses money, merchant loses goods' }
    ],
    edges: [[1,2],[2,3],[3,4],[4,5]],
    rules: ['R003 — Geographic Impossibility', 'R004 — New Device High Value']
  }
]

const nodeColors = {
  start: '#3b82f6',
  action: '#f59e0b',
  exploit: '#ef4444',
  impact: '#dc2626',
  end: '#7f1d1d'
}

export default function AttackTree() {
  const svgRef = useRef()
  const [activeFlow, setActiveFlow] = useState(attackFlows[0])
  const [selectedNode, setSelectedNode] = useState(null)

  useEffect(() => {
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const width = svgRef.current.clientWidth || 700
    const height = 220

    svg.attr('viewBox', `0 0 ${width} ${height}`)

    const flow = activeFlow
    const nodeMap = {}
    flow.nodes.forEach((n, i) => {
      nodeMap[n.id] = {
        ...n,
        x: 60 + i * (width - 120) / (flow.nodes.length - 1),
        y: height / 2
      }
    })

    // Arrow marker
    svg.append('defs').append('marker')
      .attr('id', 'arrow')
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 30).attr('refY', 0)
      .attr('markerWidth', 5).attr('markerHeight', 5)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-5L10,0L0,5')
      .attr('fill', activeFlow.color)

    // Edges
    flow.edges.forEach(([from, to], i) => {
      const s = nodeMap[from]
      const t = nodeMap[to]
      svg.append('line')
        .attr('x1', s.x).attr('y1', s.y)
        .attr('x2', s.x).attr('y2', s.y)
        .attr('stroke', activeFlow.color)
        .attr('stroke-width', 2.5)
        .attr('stroke-dasharray', '6,4')
        .attr('opacity', 0.7)
        .attr('marker-end', 'url(#arrow)')
        .transition().delay(i * 500).duration(500)
        .attr('x2', t.x).attr('y2', t.y)
    })

    // Nodes
    flow.nodes.forEach((node, i) => {
      const g = svg.append('g')
        .attr('transform', `translate(${nodeMap[node.id].x},${nodeMap[node.id].y})`)
        .style('cursor', 'pointer')
        .on('click', () => setSelectedNode(node))

      g.append('circle')
        .attr('r', 0)
        .attr('fill', nodeColors[node.type])
        .attr('stroke', 'white')
        .attr('stroke-width', 3)
        .style('filter', 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))')
        .transition().delay(i * 500).duration(400)
        .attr('r', 26)

      g.append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', 46)
        .attr('fill', '#475569')
        .attr('font-size', '10px')
        .attr('font-weight', '700')
        .style('opacity', 0)
        .text(node.label.length > 14 ? node.label.substring(0, 14) + '…' : node.label)
        .transition().delay(i * 500 + 300).duration(300)
        .style('opacity', 1)

      g.append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', 5)
        .attr('fill', 'white')
        .attr('font-size', '13px')
        .style('opacity', 0)
        .text(i + 1)
        .transition().delay(i * 500 + 200).duration(300)
        .style('opacity', 1)
    })

  }, [activeFlow])

  return (
    <div style={{
      background: 'white', borderRadius: '20px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 24px 16px',
        borderBottom: '1px solid #f1f5f9',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 800, color: '#1e293b' }}>
            🌳 UPI Fraud Attack Tree
          </h3>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>
            Real patterns from CERT-In advisories — click any node for details
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {attackFlows.map(f => (
            <button key={f.id} onClick={() => { setActiveFlow(f); setSelectedNode(null) }} style={{
              padding: '6px 14px', borderRadius: '99px', border: 'none',
              cursor: 'pointer', fontSize: '11px', fontWeight: 700,
              background: activeFlow.id === f.id ? f.color : '#f1f5f9',
              color: activeFlow.id === f.id ? 'white' : '#64748b',
              transition: 'all 0.2s'
            }}>
              {f.name}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Tree */}
      <div style={{ padding: '16px 24px 8px' }}>
        <svg ref={svgRef} style={{ width: '100%', height: '220px', overflow: 'visible' }} />
      </div>

      {/* Stats + Selected Node */}
      <div style={{ padding: '0 24px 20px', display: 'flex', gap: '12px' }}>
        <div style={{
          flex: 1, background: '#fef2f2', borderRadius: '12px',
          padding: '12px 16px', border: '1px solid #fecaca'
        }}>
          <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600, marginBottom: '2px' }}>
            CERT-IN REFERENCE
          </div>
          <div style={{ fontWeight: 700, color: '#dc2626', fontSize: '13px' }}>
            {activeFlow.certIn}
          </div>
        </div>
        <div style={{
          flex: 1, background: '#fef2f2', borderRadius: '12px',
          padding: '12px 16px', border: '1px solid #fecaca'
        }}>
          <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600, marginBottom: '2px' }}>
            TOTAL LOSS 2024
          </div>
          <div style={{ fontWeight: 700, color: '#dc2626', fontSize: '13px' }}>
            {activeFlow.totalLoss}
          </div>
        </div>
        {selectedNode ? (
          <div style={{
            flex: 2, background: '#f0f9ff', borderRadius: '12px',
            padding: '12px 16px', border: '1px solid #bae6fd'
          }}>
            <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600, marginBottom: '2px' }}>
              NODE DETAIL
            </div>
            <div style={{ fontWeight: 700, color: '#0369a1', fontSize: '12px' }}>
              {selectedNode.label}
            </div>
            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
              {selectedNode.detail}
            </div>
          </div>
        ) : (
          <div style={{
            flex: 2, background: '#f8fafc', borderRadius: '12px',
            padding: '12px 16px', border: '1px solid #e2e8f0'
          }}>
            <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600, marginBottom: '4px' }}>
              DETECTION RULES ACTIVE
            </div>
            {activeFlow.rules.map((r, i) => (
              <div key={i} style={{ fontSize: '11px', color: '#6366f1', fontWeight: 600 }}>⚡ {r}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}