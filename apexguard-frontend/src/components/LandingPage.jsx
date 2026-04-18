import { useEffect, useRef, useState } from 'react'
import hero1 from '../assets/hero-person.jpeg'
import hero2 from '../assets/solutions-person.jpg'
import hero3 from '../assets/team-person.jpeg'

function Ticker({ items }) {
  return (
    <div style={{ overflow: 'hidden', display: 'flex', userSelect: 'none' }}>
      {[0, 1].map(i => (
        <div key={i} style={{
          display: 'flex', gap: '48px', whiteSpace: 'nowrap', flexShrink: 0,
          animation: `marquee 28s linear infinite`,
          animationDelay: i === 1 ? '-14s' : '0s'
        }}>
          {items.map((item, j) => (
            <span key={j} style={{
              fontSize: '11px', fontWeight: 700, color: '#93c5fd',
              letterSpacing: '2px', textTransform: 'uppercase',
              display: 'inline-flex', alignItems: 'center', gap: '10px'
            }}>
              <span style={{ color: '#2563EB', fontSize: '8px' }}>◆</span> {item}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

function Counter({ target, suffix = '', prefix = '' }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) setStarted(true) }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [started])
  useEffect(() => {
    if (!started) return
    let c = 0; const step = target / 80
    const t = setInterval(() => {
      c += step; if (c >= target) { setCount(target); clearInterval(t) } else setCount(Math.floor(c))
    }, 20)
    return () => clearInterval(t)
  }, [started, target])
  return <span ref={ref}>{prefix}{count.toLocaleString('en-IN')}{suffix}</span>
}

export default function LandingPage({ onEnterDashboard }) {
  const [introPhase, setIntroPhase] = useState('logo')
  const [navScrolled, setNavScrolled] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setIntroPhase('fade'), 2000)
    const t2 = setTimeout(() => setIntroPhase('page'), 2700)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  useEffect(() => {
    const fn = () => setNavScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const tickers = ['Real IEEE-CIS Dataset', '5,90,540 Transactions', 'AUC Score 0.896', 'CERT-In Compliant', 'NCRB 2024 Data', 'Jamtara Patterns', 'RBI Guidelines', 'SHAP Explainable AI', 'Fraud DNA', 'Live Detection']

  if (introPhase !== 'page') return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: '#010c1f', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', opacity: introPhase === 'fade' ? 0 : 1, transition: 'opacity 0.7s ease' }}>
      <div style={{ position: 'relative', animation: 'iL 0.8s cubic-bezier(.34,1.56,.64,1) both' }}>
        {[70, 100, 138].map((s, i) => (
          <div key={i} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: s, height: s, borderRadius: '50%', border: `1px solid rgba(37,99,235,${0.5 - i * 0.14})`, animation: `ping ${1.4 + i * 0.3}s ease-out ${0.3 + i * 0.15}s infinite` }} />
        ))}
        <div style={{ width: 68, height: 68, borderRadius: '20px', background: 'linear-gradient(135deg,#2563EB,#1D4ED8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, boxShadow: '0 0 50px rgba(37,99,235,.7)' }}>🛡️</div>
      </div>
      <div style={{ textAlign: 'center', animation: 'iT .6s ease .5s both' }}>
        <div style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 34, fontWeight: 800, color: '#fff', letterSpacing: '-1px' }}>Apex<span style={{ color: '#2563EB' }}>Guard</span></div>
        <div style={{ fontSize: 10, color: '#3b5070', letterSpacing: '3px', marginTop: 4 }}>UPI FRAUD INTELLIGENCE</div>
      </div>
      <style>{`@keyframes iL{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:scale(1)}}@keyframes iT{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}@keyframes ping{0%{transform:translate(-50%,-50%) scale(1);opacity:.7}100%{transform:translate(-50%,-50%) scale(1.9);opacity:0}}`}</style>
    </div>
  )

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif", background: '#fff', color: '#0f172a', overflowX: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:#dbeafe;border-radius:99px}
        @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-100%)}}
        @keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes floatB{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
        .btn-primary{background:linear-gradient(135deg,#2563EB,#1D4ED8);color:#fff;border:none;border-radius:10px;padding:12px 24px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;box-shadow:0 4px 14px rgba(37,99,235,.35);display:inline-flex;align-items:center;gap:7px;transition:all .2s}
        .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(37,99,235,.45)}
        .btn-outline{background:#fff;color:#0f172a;border:1.5px solid #e2e8f0;border-radius:10px;padding:11px 22px;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit;display:inline-flex;align-items:center;gap:7px;transition:all .2s}
        .btn-outline:hover{border-color:#2563EB;color:#2563EB}
        .nav-link{font-size:14px;font-weight:500;color:#64748b;cursor:pointer;text-decoration:none;transition:color .2s}
        .nav-link:hover{color:#0f172a}
        .feature-row{display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px solid #f1f5f9;cursor:pointer}
        .fcard{background:#fff;border-radius:16px;padding:24px;border:1.5px solid #f1f5f9;transition:all .25s}
        .fcard:hover{border-color:#bfdbfe;box-shadow:0 12px 32px rgba(37,99,235,.09);transform:translateY(-3px)}
        .pcard{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:24px;transition:all .25s}
        .pcard:hover{background:rgba(255,255,255,.1);transform:translateY(-3px)}
        .trust-logo{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:#64748b}
      `}</style>

      {/* ══════════ NAVBAR ══════════ */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200, background: 'rgba(255,255,255,.97)', backdropFilter: 'blur(20px)', borderBottom: '1px solid #f1f5f9', padding: '0 40px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#2563EB,#1D4ED8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🛡️</div>
          <span style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontWeight: 800, fontSize: 18, letterSpacing: '-.4px' }}>Apex<span style={{ color: '#2563EB' }}>Guard</span></span>
        </div>
        <div style={{ display: 'flex', gap: 32 }}>
          {['Solutions', 'Products', 'Pricing', 'Customers'].map(l => <a key={l} className="nav-link">{l}</a>)}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn-outline" style={{ padding: '8px 18px', fontSize: 13 }}>Sign In</button>
          <button className="btn-primary" style={{ padding: '8px 18px', fontSize: 13 }} onClick={onEnterDashboard}>Get Started →</button>
        </div>
      </nav>

      {/* ══════════ HERO ══════════ */}
      <section style={{ paddingTop: 64, minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#fff', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 60% at 65% 40%,rgba(37,99,235,.05) 0%,transparent 70%)', pointerEvents: 'none' }} />

        {/* LEFT */}
        <div style={{ padding: '60px 40px 80px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 99, padding: '4px 12px', marginBottom: 22, width: 'fit-content' }}>
            <span style={{ width: 6, height: 6, background: '#22c55e', borderRadius: '50%', display: 'inline-block', animation: 'blink 2s infinite' }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: '#16a34a' }}>Start Your 7-Day Free Trial</span>
          </div>
          <h1 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 'clamp(36px,4vw,56px)', fontWeight: 800, lineHeight: 1.07, letterSpacing: '-2px', margin: '0 0 18px', color: '#0f172a' }}>
            Your Financial<br />Freedom, Just<br /><span style={{ color: '#2563EB', fontStyle: 'italic' }}>A Click Away</span>
          </h1>
          <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.7, maxWidth: 380, margin: '0 0 30px' }}>
            ApexGuard uses real-time AI and Indian fraud pattern data to stop UPI fraud before a single rupee leaves your account.
          </p>
          <div style={{ display: 'flex', gap: 10, marginBottom: 36 }}>
            <button className="btn-primary" onClick={onEnterDashboard}>Start 7 Days Free Trial</button>
            <button className="btn-outline">Learn More</button>
          </div>
          {/* avatar stack + stars */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex' }}>
              {[hero1, hero2, hero3].map((src, i) => (
                <div key={i} style={{ width: 30, height: 30, borderRadius: '50%', overflow: 'hidden', border: '2px solid #fff', marginLeft: i > 0 ? -8 : 0, boxShadow: '0 2px 6px rgba(0,0,0,.14)' }}>
                  <img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} alt="" />
                </div>
              ))}
            </div>
            <div>
              <div style={{ display: 'flex', gap: 1 }}>{[1,2,3,4,5].map(s => <span key={s} style={{ color: '#f59e0b', fontSize: 11 }}>★</span>)}</div>
              <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>Trusted by 2M+ Customers</div>
            </div>
          </div>
        </div>

        {/* RIGHT — dashboard card + person cutout */}
        <div style={{ position: 'relative', overflow: 'visible', display: 'flex', alignItems: 'center', paddingTop: 64 }}>
          {/* Dashboard card */}
          <div style={{ background: '#fff', borderRadius: 18, border: '1.5px solid #e8edf5', boxShadow: '0 20px 60px rgba(0,0,0,.10)', padding: '20px', width: '82%', marginLeft: 'auto', marginRight: 40, position: 'relative', zIndex: 2 }}>
            <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 600, marginBottom: 2 }}>TOTAL BALANCE</div>
            <div style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 26, fontWeight: 800, marginBottom: 14 }}>₹9,83,284.00</div>
            {[
              { id: 'txn_882', amt: '₹47,000', s: 'BLOCKED', c: '#ef4444', bg: '#fef2f2' },
              { id: 'txn_881', amt: '₹12,500', s: 'SAFE', c: '#22c55e', bg: '#f0fdf4' },
              { id: 'txn_880', amt: '₹2,31,000', s: 'REVIEW', c: '#f59e0b', bg: '#fffbeb' },
            ].map(t => (
              <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, marginBottom: 5, background: t.bg }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#374151' }}>{t.id}</div>
                  <div style={{ fontSize: 13, fontWeight: 800 }}>{t.amt}</div>
                </div>
                <span style={{ background: t.c, color: '#fff', borderRadius: 6, padding: '2px 8px', fontSize: 10, fontWeight: 700 }}>● {t.s}</span>
              </div>
            ))}
            <div style={{ marginTop: 10, padding: '10px', background: '#f8faff', borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 600 }}>Account Type</div><div style={{ fontSize: 12, fontWeight: 700 }}>Credit Card</div></div>
              <div style={{ fontSize: 10, color: '#2563EB', fontWeight: 700 }}>Pal Power ▸</div>
            </div>
            {/* FRAUD BLOCKED badge */}
            <div style={{ position: 'absolute', top: -16, right: -16, background: '#ef4444', color: '#fff', borderRadius: 10, padding: '7px 12px', fontSize: 10, fontWeight: 800, boxShadow: '0 4px 14px rgba(239,68,68,.4)', animation: 'floatB 3s ease-in-out infinite', lineHeight: 1.5 }}>
              🚨 FRAUD BLOCKED<br /><span style={{ fontWeight: 400, opacity: .85 }}>Risk Score: 94/100</span>
            </div>
          </div>

          {/* PERSON 1 cutout */}
          <div style={{ position: 'absolute', bottom: 0, left: 10, zIndex: 5, width: 200, height: 320, animation: 'floatY 5s ease-in-out infinite' }}>
            <img src={hero1} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block', borderRadius: '14px 14px 0 0', WebkitMaskImage: 'linear-gradient(to bottom,black 58%,transparent 100%)', maskImage: 'linear-gradient(to bottom,black 58%,transparent 100%)', filter: 'drop-shadow(0 16px 28px rgba(0,0,0,.18))' }} />
          </div>

          {/* AUC badge */}
          <div style={{ position: 'absolute', bottom: 70, right: 24, zIndex: 6, background: 'linear-gradient(135deg,#2563EB,#1d4ed8)', borderRadius: 12, padding: '9px 14px', color: '#fff', boxShadow: '0 6px 20px rgba(37,99,235,.4)', animation: 'floatY 4s ease-in-out 1s infinite' }}>
            <div style={{ fontSize: 9, fontWeight: 700, opacity: .8 }}>AUC Score</div>
            <div style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 20, fontWeight: 800 }}>0.896</div>
          </div>
        </div>
      </section>

      {/* ══════════ TRUST LOGOS ══════════ */}
      <section style={{ padding: '26px 60px', background: '#fff', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
        <p style={{ textAlign: 'center', fontSize: 11, fontWeight: 700, color: '#94a3b8', letterSpacing: '2px', marginBottom: 18 }}>TRUSTED BY OVER 100 COMPANIES IN THEIR FINANCIAL PROCESSES</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap' }}>
          {[{ name: 'NPCI', icon: '⚡' }, { name: 'CERT-In', icon: '🔐' }, { name: 'IEEE-CIS', icon: '🏛️' }, { name: 'RBI', icon: '🏦' }, { name: 'NCRB 2024', icon: '📊' }].map(l => (
            <div key={l.name} className="trust-logo"><span style={{ fontSize: 16 }}>{l.icon}</span> {l.name}</div>
          ))}
        </div>
      </section>

      {/* ══════════ EXPERT SOLUTIONS — right panel of Dribbble ══════════ */}
      <section style={{ padding: '80px 60px', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 99, padding: '4px 12px', marginBottom: 20, boxShadow: '0 2px 8px rgba(0,0,0,.06)' }}>
              <span style={{ width: 8, height: 8, background: '#f97316', borderRadius: '50%' }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: '#64748b' }}>About Us</span>
            </div>
            <h2 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 'clamp(28px,3vw,42px)', fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.1, margin: '0 0 14px' }}>
              Expert Solutions for <span style={{ color: '#2563EB' }}>Your Financial Future</span>
            </h2>
            <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7, margin: '0 0 22px', maxWidth: 420 }}>Our comprehensive solutions provide expert guidance in budgeting, expense tracking, investment management, and more.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 26 }}>
              {['50+ Countries Worldwide', '98% Customer Satisfaction', 'Over 500K+ App Downloads', '24/7 Customer Support'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#374151' }}>
                  <span style={{ width: 16, height: 16, background: '#eff6ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#2563EB', flexShrink: 0 }}>✓</span>
                  {item}
                </div>
              ))}
            </div>
            <button className="btn-primary" onClick={onEnterDashboard}>Start 7 Days Free Trial →</button>
            <div style={{ display: 'flex', marginTop: 28, paddingTop: 22, borderTop: '1px solid #f1f5f9' }}>
              {[['5,90K+', 'Transactions'], ['0.896', 'AUC Score'], ['160M+', 'Txns yearly']].map(([v, l], i) => (
                <div key={l} style={{ textAlign: 'center', padding: '0 20px', borderRight: i < 2 ? '1px solid #f1f5f9' : 'none', paddingLeft: i === 0 ? 0 : 20 }}>
                  <div style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 22, fontWeight: 800 }}>{v}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* PHOTO 2 + PHOTO 3 badge */}
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: -20, right: -16, zIndex: 10, background: '#fff', borderRadius: 16, padding: '10px 14px', boxShadow: '0 10px 30px rgba(0,0,0,.12)', display: 'flex', alignItems: 'center', gap: 10, animation: 'floatB 5s ease-in-out infinite' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, overflow: 'hidden', flexShrink: 0 }}>
                <img src={hero3} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
              </div>
              <div>
                <div style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontWeight: 800, fontSize: 15 }}>106+</div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>Awards Winning</div>
              </div>
            </div>
            <div style={{ borderRadius: 20, overflow: 'hidden', height: 440, boxShadow: '0 24px 60px rgba(0,0,0,.12)' }}>
              <img src={hero2} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ TICKER ══════════ */}
      <div style={{ background: '#010c1f', padding: '12px 0', overflow: 'hidden' }}><Ticker items={tickers} /></div>

      {/* ══════════ EVOLVES ══════════ */}
      <section style={{ padding: '80px 60px', background: '#f8faff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-block', background: '#fff', border: '1px solid #e2e8f0', borderRadius: 99, padding: '4px 12px', marginBottom: 16, fontSize: 11, fontWeight: 700, color: '#64748b' }}>Payment Feature</div>
            <h2 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 'clamp(28px,3vw,42px)', fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.1, margin: '0 0 14px' }}>
              An experience that <em style={{ color: '#2563EB', fontStyle: 'italic' }}>evolves</em> and scales with you.
            </h2>
            <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7, margin: '0 0 24px', maxWidth: 400 }}>Our platform adapts to your needs, providing a seamless fraud detection experience that grows and scales as you do.</p>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {[
                { icon: '📡', t: 'Time Analytics and Reporting →', d: 'Sub-200ms detection on every UPI transaction' },
                { icon: '🛡️', t: 'Advanced Fraud Detection and Security →', d: '590K+ real transactions trained model' },
                { icon: '🔔', t: 'Smart Notifications for Transactions →', d: 'Plain-language alerts in real-time' },
                { icon: '📱', t: 'Personalized Budgeting and Savings Tools →', d: 'Dual view — Analyst + User Warning mode' },
              ].map(item => (
                <div key={item.t} className="feature-row">
                  <div style={{ width: 34, height: 34, flexShrink: 0, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>{item.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>{item.t}</div>
                    <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 1 }}>{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* feature tiles grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            {[
              { icon: '🌳', title: 'Attack Tree', color: '#eff6ff' },
              { icon: '⚙️', title: 'Rule Engine', color: '#fdf4ff' },
              { icon: '🗺️', title: 'Heatmap', color: '#f0fdf4' },
              { icon: '🔬', title: 'Fraud DNA', color: '#fff7ed' },
              { icon: '📊', title: 'SHAP Chart', color: '#f0f9ff' },
              { icon: '🎯', title: 'Risk Scorer', color: '#fef2f2' },
            ].map(c => (
              <div key={c.title} style={{ background: c.color, borderRadius: 14, padding: '18px 12px', textAlign: 'center', border: '1px solid rgba(0,0,0,.04)', cursor: 'pointer', transition: 'transform .2s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                onClick={onEnterDashboard}>
                <div style={{ fontSize: 24, marginBottom: 7 }}>{c.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#374151' }}>{c.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section style={{ padding: '80px 60px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#2563EB', letterSpacing: '3px', marginBottom: 12 }}>INTELLIGENCE AT SCALE</p>
          <h2 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 'clamp(24px,2.6vw,38px)', fontWeight: 800, letterSpacing: '-1px', margin: '0 0 10px' }}>Built For India. Backed By Real Data.</h2>
          <p style={{ fontSize: 14, color: '#64748b', margin: '0 0 44px' }}>Trained on real transactions. Powered by actual NCRB cybercrime statistics.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18 }}>
            {[
              { icon: '📊', v: 590540, suf: '+', pre: '', label: 'Transactions Analyzed', sub: 'IEEE-CIS Real Dataset', c: '#2563EB' },
              { icon: '🧠', v: 89, suf: '%', pre: '', label: 'AUC Detection Score', sub: 'Random Forest Model', c: '#7c3aed' },
              { icon: '🗺️', v: 15, suf: ' States', pre: '', label: 'India Coverage', sub: 'NCRB 2024 Data', c: '#059669' },
              { icon: '💰', v: 28000, suf: 'Cr+', pre: '₹', label: 'Fraud Value Tracked', sub: 'Annual estimate', c: '#dc2626' },
            ].map(s => (
              <div key={s.label} style={{ background: '#f8faff', borderRadius: 18, padding: '26px 16px', border: '1.5px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
                <div style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 30, fontWeight: 800, color: s.c, lineHeight: 1 }}><Counter target={s.v} prefix={s.pre} suffix={s.suf} /></div>
                <div style={{ fontWeight: 700, fontSize: 12, margin: '8px 0 3px' }}>{s.label}</div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ SECURITY ══════════ */}
      <section style={{ padding: '48px 60px', background: '#eff6ff', borderTop: '1px solid #dbeafe', borderBottom: '1px solid #dbeafe' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 40, flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 'clamp(20px,2vw,30px)', fontWeight: 800, marginBottom: 8 }}><span style={{ color: '#2563EB' }}>100%</span> SECURE</h3>
            <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.65, maxWidth: 440 }}>ApexGuard protects every UPI transaction with multi-layer AI fraud detection — behavioral analysis, real-time risk scoring, and explainable decisions.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {['🔐 End-to-End Secure', '📋 CERT-In Compliant', '🏛️ RBI Guidelines', '⚡ Sub-200ms Detection'].map(b => (
              <div key={b} style={{ background: '#fff', borderRadius: 9, padding: '10px 14px', fontSize: 12, fontWeight: 700, border: '1px solid #bfdbfe' }}>{b}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}
      <section style={{ padding: '80px 60px', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#2563EB', letterSpacing: '3px', marginBottom: 8, textAlign: 'center' }}>WHAT APEXGUARD DOES</p>
          <h2 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 'clamp(24px,2.6vw,38px)', fontWeight: 800, letterSpacing: '-1px', textAlign: 'center', margin: '0 0 40px' }}>Every Feature Built For India.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              { icon: '🌳', title: 'UPI Fraud Attack Tree', sub: 'Visualize live fraud flows — SIM Swap, Vishing, Fake QR Code. D3.js animated attack tree shows every step.', tags: ['SIM Swap', 'Vishing', 'Fake QR', 'D3.js Live'] },
              { icon: '⚙️', title: 'Detection Rule Engine', sub: '5 intelligent rules fire in real-time — velocity checks, new recipient flags, after-hours alerts, impossible travel.', tags: ['5 Live Rules', 'Auto-Fire', 'SHAP Explainable', 'Real-time'] },
              { icon: '🗺️', title: 'India Fraud Intelligence Map', sub: 'State-by-state cybercrime heatmap powered by NCRB 2024 data. Jamtara fraud corridor visualized.', tags: ['NCRB 2024', '15 States', 'Jamtara Ring', 'Live Counter'] },
              { icon: '🔬', title: 'Fraud DNA Fingerprinting', sub: 'Every blocked transaction generates a unique DNA profile — amount pattern, time signature, device fingerprint.', tags: ['DNA Profile', 'Behavioral', 'Forensic Report', 'PDF Export'] },
            ].map(f => (
              <div key={f.title} className="fcard">
                <div style={{ fontSize: 28, marginBottom: 10 }}>{f.icon}</div>
                <h3 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 17, fontWeight: 800, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, marginBottom: 14 }}>{f.sub}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
                  {f.tags.map(t => <span key={t} style={{ background: '#eff6ff', color: '#2563EB', borderRadius: 5, padding: '2px 8px', fontSize: 10, fontWeight: 700 }}>{t}</span>)}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600 }}>Live Demo Available</span>
                  <button className="btn-primary" style={{ padding: '6px 12px', fontSize: 11, borderRadius: 7 }} onClick={onEnterDashboard}>View →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ PHONEPE DARK ══════════ */}
      <section style={{ padding: '80px 60px', background: '#010c1f', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: 700, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(37,99,235,.15) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#2563EB', letterSpacing: '3px', marginBottom: 10, textAlign: 'center' }}>SECURING INDIA'S UPI STACK</p>
          <h2 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 'clamp(26px,3vw,44px)', fontWeight: 800, letterSpacing: '-1.5px', color: '#fff', textAlign: 'center', margin: '0 0 12px' }}>Real-Time Detection Across<br /><span style={{ color: '#3b82f6' }}>Every UPI Gateway</span></h2>
          <p style={{ fontSize: 14, color: '#64748b', textAlign: 'center', margin: '0 auto 44px', maxWidth: 520 }}>From PhonePe to GPay to Paytm — one unified fraud intelligence layer.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 22 }}>
            {[
              { icon: '📱', name: 'PhonePe Guard', desc: 'Real-time velocity check on P2P transfers. SIM Swap detection in < 200ms.', s: 'PROTECTED', c: '#a855f7', txn: '2.1L+ txns/day' },
              { icon: '💳', name: 'GPay Shield', desc: 'New beneficiary flag + late-night alert. Account takeover prevention active.', s: 'PROTECTED', c: '#22c55e', txn: '1.8L+ txns/day' },
              { icon: '🏦', name: 'Paytm Watch', desc: 'Fake QR correlation engine. Merchant fraud pattern matching via NCRB data.', s: 'MONITORING', c: '#3b82f6', txn: '95K+ txns/day' },
            ].map(p => (
              <div key={p.name} className="pcard">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <span style={{ fontSize: 26 }}>{p.icon}</span>
                  <span style={{ background: `${p.c}25`, color: p.c, borderRadius: 7, padding: '3px 9px', fontSize: 10, fontWeight: 700, border: `1px solid ${p.c}35` }}>● {p.s}</span>
                </div>
                <div style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 6 }}>{p.name}</div>
                <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.6, marginBottom: 12 }}>{p.desc}</p>
                <div style={{ fontSize: 11, color: p.c, fontWeight: 700 }}>⚡ {p.txn}</div>
              </div>
            ))}
          </div>
          <div style={{ background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.08)', borderRadius: 12, padding: '18px 24px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            {[['< 200ms', 'Avg Detection Time'], ['₹4.2 Cr', 'Saved This Month'], ['3 Apps', 'UPI Platforms'], ['99.3%', 'Uptime SLA'], ['0 Logins', 'Required to Demo']].map(([v, l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 18, fontWeight: 800, color: '#fff' }}>{v}</div>
                <div style={{ fontSize: 10, color: '#64748b', fontWeight: 600, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ HOW IT WORKS ══════════ */}
      <section style={{ padding: '80px 60px', background: '#f8faff' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#2563EB', letterSpacing: '3px', marginBottom: 10, textAlign: 'center' }}>HOW IT WORKS</p>
          <h2 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 'clamp(24px,2.6vw,38px)', fontWeight: 800, letterSpacing: '-1px', textAlign: 'center', margin: '0 0 40px' }}>Fraud Stopped in 3 Steps.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
            {[
              { n: '01', icon: '📡', title: 'Transaction Enters', desc: 'Every UPI transaction is intercepted and passed to the ApexGuard risk engine in real-time before processing.' },
              { n: '02', icon: '🧠', title: 'AI Scores the Risk', desc: 'Random Forest + 5 rule layers + behavioral baseline generate a 0–100 risk score. SHAP explains every point.' },
              { n: '03', icon: '🛡️', title: 'Block or Approve', desc: 'High-risk transactions are blocked instantly. The user gets a plain-language alert and next steps.' },
            ].map(s => (
              <div key={s.n} style={{ background: '#fff', borderRadius: 18, padding: '26px', border: '1.5px solid #e2e8f0', position: 'relative', overflow: 'hidden' }}>
                <div style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 56, fontWeight: 800, color: '#f0f4ff', position: 'absolute', top: 6, right: 14, lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 16, fontWeight: 800, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section style={{ padding: '80px 60px', background: '#fff', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#2563EB', letterSpacing: '3px', marginBottom: 14 }}>LIVE DEMO · NO LOGIN REQUIRED</p>
          <h2 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 'clamp(28px,3.5vw,50px)', fontWeight: 800, letterSpacing: '-1.5px', margin: '0 0 14px' }}>Experience ApexGuard.<br /><span style={{ color: '#2563EB' }}>Live. Right Now.</span></h2>
          <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.65, margin: '0 0 30px' }}>Real data. Real intelligence. Zero setup.</p>
          <button className="btn-primary" style={{ fontSize: 15, padding: '14px 34px', borderRadius: 12 }} onClick={onEnterDashboard}>Open Live Dashboard →</button>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer style={{ background: '#0f172a', padding: '40px 60px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#2563EB,#1D4ED8)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🛡️</div>
            <div>
              <div style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontWeight: 800, color: '#fff', fontSize: 14 }}>Apex<span style={{ color: '#3b82f6' }}>Guard</span></div>
              <div style={{ fontSize: 10, color: '#334155', marginTop: 1 }}>KODE Hackathon · PS4 · IEEE-CIS · NCRB 2024</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 28 }}>
            {['Features', 'Intelligence', 'GitHub', 'Team'].map(l => <a key={l} className="nav-link" style={{ color: '#475569' }}>{l}</a>)}
          </div>
        </div>
      </footer>
    </div>
  )
}