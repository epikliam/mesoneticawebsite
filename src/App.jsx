import React, { useState } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');`;

const STYLES = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { 
    font-family: 'Inter', sans-serif; 
    background-color: #080e1a; 
    color: #f3f4f6; 
    min-height: 100vh; 
    overflow-x: hidden;
  }

  h1, h2, h3, h4, .kanit { font-family: 'Kanit', sans-serif; letter-spacing: -0.01em; }
  
  @keyframes stormShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes float {
    0% { transform: translateY(0px) translateX(0px); }
    33% { transform: translateY(-15px) translateX(10px); }
    66% { transform: translateY(10px) translateX(-10px); }
    100% { transform: translateY(0px) translateX(0px); }
  }
  @keyframes pulseGlow {
    0% { opacity: 0.3; transform: scale(1); }
    50% { opacity: 0.6; transform: scale(1.1); }
    100% { opacity: 0.3; transform: scale(1); }
  }
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.2; }
  }
  @keyframes shimmerSlide {
    0%   { transform: translateX(-150%); }
    100% { transform: translateX(150%);  }
  }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .weather-gradient {
    background: linear-gradient(160deg, #0d1829 0%, #080e1a 50%, #060c14 100%);
    position: relative;
    overflow: hidden;
  }

  .dot-grid {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(29, 79, 156, 0.18) 1px, transparent 1px);
    background-size: 32px 32px;
    pointer-events: none;
    z-index: 0;
  }

  .nav-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1.5rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    z-index: 10;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .nav-brand {
    display: flex; align-items: center; gap: 0.6rem;
    text-decoration: none; color: inherit;
    background: none; border: none; padding: 0; cursor: pointer;
  }

  .nav-link {
    font-family: 'Inter', sans-serif;
    font-size: 0.8rem; font-weight: 600;
    color: #6b7280; text-transform: uppercase; letter-spacing: 0.12em;
    background: none; border: none; cursor: pointer;
    padding: 0.5rem 0; position: relative;
    transition: color 0.2s ease; text-decoration: none; display: inline-block;
  }
  .nav-link::after {
    content: ''; position: absolute; bottom: 0; left: 0;
    width: 0; height: 2px;
    background: linear-gradient(90deg, #1d4f9c, #5ba4fc);
    transition: width 0.3s ease;
  }
  .nav-link:hover, .nav-link.active { color: #fff; }
  .nav-link:hover::after, .nav-link.active::after { width: 100%; }

  .btn-action {
    display: inline-flex; align-items: center; gap: 0.6rem;
    background: linear-gradient(135deg, #1d4f9c 0%, #2666c9 100%);
    color: #fff; font-family: 'Kanit', sans-serif; font-weight: 600;
    font-size: 0.85rem; letter-spacing: 0.05em; text-transform: uppercase;
    padding: 0.85rem 2.5rem; border: none; border-radius: 4px;
    cursor: pointer; transition: all 0.25s ease; text-decoration: none;
    box-shadow: 0 4px 20px rgba(29,79,156,0.45), inset 0 1px 0 rgba(255,255,255,0.1);
    position: relative; overflow: hidden;
  }
  .btn-action::before {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.10) 50%, transparent 60%);
    animation: shimmerSlide 3s infinite;
  }
  .btn-action:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(29,79,156,0.65), inset 0 1px 0 rgba(255,255,255,0.15);
  }

  .btn-secondary {
    display: inline-flex; align-items: center; gap: 0.6rem;
    background: rgba(255,255,255,0.04); backdrop-filter: blur(8px);
    color: #e5e7eb; font-family: 'Kanit', sans-serif; font-weight: 600;
    font-size: 0.85rem; letter-spacing: 0.05em; text-transform: uppercase;
    padding: 0.85rem 2rem; border: 1px solid rgba(255,255,255,0.1);
    border-radius: 4px; cursor: pointer; transition: all 0.25s ease; text-decoration: none;
  }
  .btn-secondary:hover {
    background: rgba(29,79,156,0.15); border-color: rgba(91,164,252,0.4);
    color: #fff; transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(29,79,156,0.2);
  }

  .btn-ghost {
    display: inline-flex; align-items: center; gap: 0.6rem;
    background: transparent; color: #6b7280;
    font-family: 'Kanit', sans-serif; font-weight: 600;
    font-size: 0.85rem; letter-spacing: 0.05em; text-transform: uppercase;
    padding: 0.85rem 1.5rem; border: none; border-radius: 4px;
    cursor: pointer; transition: all 0.25s ease; text-decoration: none;
  }
  .btn-ghost:hover { color: #e5e7eb; background: rgba(255,255,255,0.04); }

  .feature-card {
    background: rgba(13,24,41,0.6);
    border: 1px solid rgba(255,255,255,0.06);
    padding: 2.5rem; border-radius: 10px;
    transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
    backdrop-filter: blur(16px); position: relative; overflow: hidden;
    min-width: 0;
  }
  .feature-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(91,164,252,0.25), transparent);
  }
  .feature-card:hover {
    transform: translateY(-6px); border-color: rgba(29,79,156,0.4);
    box-shadow: 0 16px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(29,79,156,0.15),
                inset 0 1px 0 rgba(91,164,252,0.08);
  }
  .feature-icon {
    width: 48px; height: 48px;
    background: linear-gradient(135deg, rgba(29,79,156,0.25), rgba(29,79,156,0.1));
    border: 1px solid rgba(29,79,156,0.45); border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    color: #5ba4fc; font-size: 1.4rem; margin-bottom: 1.5rem;
    box-shadow: 0 4px 12px rgba(29,79,156,0.2);
  }

  .attr-card {
    background: rgba(13,24,41,0.5); border: 1px solid rgba(255,255,255,0.07);
    border-radius: 12px; padding: 2rem; backdrop-filter: blur(16px); height: 100%;
    min-width: 0;
  }

  .fade-in   { animation: fadeIn 0.7s cubic-bezier(0.16,1,0.3,1) forwards; }
  .fade-in-1 { animation: fadeIn 0.7s 0.10s cubic-bezier(0.16,1,0.3,1) both; }
  .fade-in-2 { animation: fadeIn 0.7s 0.25s cubic-bezier(0.16,1,0.3,1) both; }
  .fade-in-3 { animation: fadeIn 0.7s 0.40s cubic-bezier(0.16,1,0.3,1) both; }
  .fade-in-4 { animation: fadeIn 0.7s 0.55s cubic-bezier(0.16,1,0.3,1) both; }

  /* Hero section — horizontal padding lives here so media queries can override it */
  .hero-section {
    padding-left: 4rem;
    padding-right: 4rem;
  }

  /* Hero inner grid */
  .hero-grid {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 3rem;
    align-items: center;
    position: relative;
    z-index: 1;
  }

  /* Hero text column — constrain so paragraph doesn't stretch on wide viewports */
  .hero-text-col {
    min-width: 0;
    max-width: 560px;
  }

  .status-card-wrap {
    min-width: 0;
    width: 100%;
  }

  .btn-group { display: flex; flex-direction: column; gap: 1rem; }

  .download-banner {
    position: relative; margin-top: 3rem; border-radius: 12px;
    overflow: hidden; padding: 3rem 2.5rem;
    display: flex; flex-wrap: wrap; gap: 2rem;
    align-items: center; justify-content: space-between;
    border: 1px solid rgba(29,79,156,0.3);
    background: linear-gradient(135deg, rgba(29,79,156,0.12) 0%, rgba(13,24,41,0.8) 60%, rgba(8,14,26,0.9) 100%);
  }
  .download-banner::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse at 0% 50%, rgba(29,79,156,0.2) 0%, transparent 60%),
                radial-gradient(ellipse at 100% 50%, rgba(91,164,252,0.05) 0%, transparent 50%);
    pointer-events: none;
  }
  .download-banner::after {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, #1d4f9c, #5ba4fc, #1d4f9c);
    background-size: 200% 100%; animation: shimmer 4s linear infinite;
  }

  .status-dot { width: 8px; height: 8px; border-radius: 50%; animation: blink 2.5s infinite; }

  .scanline-wrap { position: relative; overflow: hidden; }
  .scanline-wrap::after {
    content: ''; position: absolute; left: 0; right: 0; height: 60px;
    background: linear-gradient(transparent, rgba(91,164,252,0.05), transparent);
    top: -60px;
    animation: scanline 3.5s linear infinite; pointer-events: none;
  }
  @keyframes scanline {
    0%   { top: -60px; }
    100% { top: 100%; }
  }

  .section-divider {
    width: 100%; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(29,79,156,0.4), rgba(91,164,252,0.2), rgba(29,79,156,0.4), transparent);
  }

  .tag-chip {
    font-size: 0.7rem; font-family: 'Inter', sans-serif;
    border: 1px solid rgba(29,79,156,0.5); color: #5ba4fc;
    padding: 0.3rem 0.7rem; border-radius: 4px;
    background: rgba(29,79,156,0.15); font-weight: 600; letter-spacing: 0.04em;
  }
  .tag-chip.muted { border-color: rgba(255,255,255,0.1); color: #6b7280; background: transparent; }

  .stat-number {
    font-family: 'Kanit', sans-serif; font-size: 2rem; font-weight: 800; line-height: 1;
    background: linear-gradient(135deg, #fff 30%, #5ba4fc 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }

  /* Contact form */
  .contact-input {
    width: 100%; background: rgba(8,14,26,0.8);
    border: 1px solid rgba(255,255,255,0.08); border-radius: 6px;
    padding: 0.9rem 1.1rem; color: #f3f4f6;
    font-family: 'Inter', sans-serif; font-size: 0.9rem;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
    outline: none; resize: vertical;
  }
  .contact-input::placeholder { color: #374151; }
  .contact-input:focus {
    border-color: rgba(29,79,156,0.6);
    box-shadow: 0 0 0 3px rgba(29,79,156,0.12);
  }
  .contact-label {
    display: block; font-size: 0.72rem; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.12em;
    color: #6b7280; margin-bottom: 0.5rem; font-family: 'Inter', sans-serif;
  }

  /* ── 900px: stack hero grid to single column ── */
  @media (max-width: 900px) {
    .hero-grid {
      grid-template-columns: 1fr !important;
    }
    .hero-text-col {
      max-width: 100%;
    }
  }

  /* ── 768px: btn-group goes horizontal ── */
  @media (max-width: 768px) {
    .btn-group { flex-direction: row; flex-wrap: wrap; }
    .features-grid { grid-template-columns: 1fr !important; }
  }

  /* ── 640px: full mobile pass ── */
  @media (max-width: 640px) {
    .hero-section {
      padding-left: 1.2rem !important;
      padding-right: 1.2rem !important;
      padding-top: 8rem !important;
      padding-bottom: 3rem !important;
    }
    .hero-grid {
      gap: 2rem !important;
    }
    .feature-card { padding: 1.5rem; }
    .download-banner { padding: 2rem 1.5rem; }
    .footer-grid {
      grid-template-columns: 1fr !important;
    }
    .footer-right {
      justify-self: start !important;
      text-align: left !important;
    }
  }

  /* ── 500px: nav stacks ── */
  @media (max-width: 500px) {
    .nav-container {
      flex-direction: column;
      align-items: flex-start;
      padding: 1rem 1.2rem;
      gap: 0.75rem;
    }
    .nav-container nav {
      gap: 1rem;
      flex-wrap: wrap;
    }
    .epikliam-nav { display: none; }
  }

  /* ── 600px: epikliam logo in nav hides a bit earlier ── */
  @media (max-width: 600px) {
    .epikliam-nav { display: none; }
  }
`;

// ─── Navbar ────────────────────────────────────────────────────────────
function Navbar({ active, setActive }) {
  return (
    <header style={{ position: "absolute", top: 0, left: 0, width: "100%", zIndex: 100, borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="nav-container">
        <div style={{ display: "flex", alignItems: "center", gap: "1.2rem" }}>
          <button onClick={() => setActive("home")} className="nav-brand">
            <img src="/meso_wo2.png" alt="Mesonetica Icon" style={{ height: "50px", width: "auto", objectFit: "contain", display: "block" }} />
            <img src="/meso_kanit_wo_ds.png" alt="Mesonetica" style={{ height: "60px", width: "auto", objectFit: "contain", display: "block" }} />
          </button>
          <div style={{ width: 1, height: 32, background: "rgba(255,255,255,0.1)", flexShrink: 0 }} />
          <a href="https://www.epikliam.com" target="_blank" rel="noopener noreferrer" className="epikliam-nav" style={{ flexShrink: 0, opacity: 0.7, transition: "opacity 0.2s" }}
            onMouseOver={e => e.currentTarget.style.opacity = 1}
            onMouseOut={e => e.currentTarget.style.opacity = 0.7}>
            <img src="/epikliamstock.png" alt="epikliam" style={{ height: "44px", width: "auto", objectFit: "contain", display: "block" }} />
          </a>
        </div>
        <nav style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "nowrap" }}>
          <button className={`nav-link ${active === "home" ? "active" : ""}`} onClick={() => setActive("home")}>Home</button>
          <button className={`nav-link ${active === "attributions" ? "active" : ""}`} onClick={() => setActive("attributions")}>Attributions</button>
          <button className={`nav-link ${active === "contact" ? "active" : ""}`} onClick={() => setActive("contact")}>Contact</button>
        </nav>
      </div>
    </header>
  );
}

// ─── MiniGraph ─────────────────────────────────────────────────────────
function MiniGraph({ points, height = 72, valueFormatter = (v) => String(v) }) {
  const gid = React.useMemo(() => `mg-${Math.random().toString(36).slice(2, 9)}`, []);

  const { dLine, dArea, meanY, labelTop, labelBottom, labelMean, hasData } = React.useMemo(() => {
    const raw = (points || []).filter(p => p && Number.isFinite(p.x) && Number.isFinite(p.y)).slice(-15);
    if (raw.length < 2) return { dLine: "", dArea: "", meanY: 0, labelTop: "", labelBottom: "", labelMean: "", hasData: false };

    let min = Infinity, max = -Infinity, sum = 0;
    for (const p of raw) {
      if (p.y < min) min = p.y;
      if (p.y > max) max = p.y;
      sum += p.y;
    }
    if (min === max) { min -= 1; max += 1; }
    const avg = sum / raw.length;
    const pad = Math.max(1e-9, (max - min) * 0.08);
    const domMin = min - pad, domMax = max + pad;
    const xs = raw.map(p => p.x);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const pL = 10, pR = 10, pT = 6, pB = 6;
    const plotW = 1000 - pL - pR, plotH = height - pT - pB;
    const sx = x => pL + (maxX === minX ? 0 : ((x - minX) / (maxX - minX)) * plotW);
    const sy = y => pT + plotH - ((y - domMin) / (domMax - domMin)) * plotH;
    const line = raw.map((p, i) => `${i === 0 ? "M" : "L"} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(" ");
    const lastX = sx(raw[raw.length - 1].x), firstX = sx(raw[0].x), baseY = pT + plotH;
    const area = `${line} L ${lastX.toFixed(1)} ${baseY.toFixed(1)} L ${firstX.toFixed(1)} ${baseY.toFixed(1)} Z`;
    return {
      dLine: line, dArea: area, meanY: sy(avg),
      labelTop: valueFormatter(max), labelBottom: valueFormatter(min), labelMean: valueFormatter(Math.round(avg)),
      hasData: true,
    };
  }, [points, height, valueFormatter]);

  if (!hasData) return <div style={{ height, background: "rgba(0,0,0,0.2)", borderRadius: 8, border: "1px solid rgba(255,255,255,0.04)" }} />;

  return (
    <div style={{ display: "flex", alignItems: "stretch", gap: 8, height, width: "100%" }}>
      <div style={{ width: 42, flexShrink: 0, position: "relative", fontFamily: "'Inter', sans-serif", fontSize: "0.58rem", color: "#4b5563", textAlign: "right", whiteSpace: "nowrap" }}>
        <span style={{ position: "absolute", top: 0, right: 0 }}>{labelTop}</span>
        <span style={{ position: "absolute", right: 0, color: "#6b7280", transform: "translateY(-50%)", top: `${Math.min(Math.max((meanY / height) * 100, 12), 60)}%`, whiteSpace: "nowrap" }}>μ {labelMean}</span>
        <span style={{ position: "absolute", bottom: 0, right: 0 }}>{labelBottom}</span>
      </div>
      <svg viewBox={`0 0 1000 ${height}`} preserveAspectRatio="none"
        style={{ flex: 1, minWidth: 0, borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.25)", overflow: "hidden" }}>
        <defs>
          <linearGradient id={`${gid}-stroke`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1d4f9c" />
            <stop offset="100%" stopColor="#5ba4fc" />
          </linearGradient>
          <linearGradient id={`${gid}-fill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5ba4fc" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#5ba4fc" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="10" x2="990" y1={meanY} y2={meanY} stroke="rgba(91,164,252,0.25)" strokeWidth="1.5" strokeDasharray="6 5" />
        <path d={dArea} fill={`url(#${gid}-fill)`} />
        <path d={dLine} fill="none" stroke={`url(#${gid}-stroke)`} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// ─── Status Card ───────────────────────────────────────────────────────
function StatusCard() {
  const [status, setStatus] = useState("checking");
  const [responseMs, setResponseMs] = useState(null);
  const [checkedAt, setCheckedAt] = useState(null);
  const [history, setHistory] = useState([]);

  const check = async () => {
    setStatus("checking");
    const start = performance.now();
    try {
      await fetch("https://mesoflash-api.epikliam.com/docs", { method: "HEAD", mode: "no-cors" });
      const ms = Math.round(performance.now() - start);
      setResponseMs(ms);
      setStatus("online");
      setHistory(prev => [...prev, { x: Date.now(), y: ms }].slice(-15));
    } catch {
      setStatus("offline");
      setResponseMs(null);
    }
    setCheckedAt(new Date());
  };

  React.useEffect(() => {
    check();
    const id = setInterval(() => { if (!document.hidden) check(); }, 10000);
    return () => clearInterval(id);
  }, []);

  const dotColor = status === "online" ? "#22c55e" : status === "offline" ? "#ef4444" : "#eab308";
  const dotGlow = status === "online" ? "rgba(34,197,94,0.6)" : status === "offline" ? "rgba(239,68,68,0.5)" : "rgba(234,179,8,0.5)";
  const statusLabel = status === "online" ? "Online" : status === "offline" ? "Offline" : "Checking…";
  const speedLabel = responseMs == null ? "—" : responseMs < 300 ? "Fast" : responseMs < 800 ? "Moderate" : "Slow";
  const speedColor = responseMs == null ? "#6b7280" : responseMs < 300 ? "#22c55e" : responseMs < 800 ? "#eab308" : "#ef4444";

  const statBox = { background: "rgba(0,0,0,0.3)", padding: "1.2rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.04)" };
  const statLabel = { fontSize: "0.65rem", color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.5rem", fontWeight: 700 };

  return (
    /* status-card-wrap gives the card min-width:0 so it shrinks properly in the grid */
    <div className="status-card-wrap">
      <div className="feature-card scanline-wrap fade-in-3" style={{ display: "flex", flexDirection: "column", gap: "1.2rem", padding: "1.8rem", background: "rgba(8,14,26,0.7)", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="kanit" style={{ color: "#9ca3af", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "0.75rem" }}>Server Status</span>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div className="status-dot" style={{ background: dotColor, boxShadow: `0 0 8px ${dotGlow}` }} />
            <span style={{ fontSize: "0.7rem", color: "#6b7280", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>{statusLabel}</span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
          <div style={statBox}>
            <div style={statLabel}>API Endpoint</div>
            <div className="stat-number" style={{ fontSize: "1.1rem" }}>
              <a href="https://mesoflash-api.epikliam.com/docs" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
                mesoflashAPI
              </a>
            </div>
          </div>
          <div style={statBox}>
            <div style={statLabel}>Project Phase</div>
            <div className="stat-number">Beta</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
          <div style={{ ...statBox, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
            <div style={statLabel}>Response Time</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem" }}>
              <span className="stat-number" style={{ fontSize: "1.5rem" }}>{responseMs != null ? responseMs : "—"}</span>
              {responseMs != null && <span style={{ fontSize: "0.7rem", color: "#4b5563", fontFamily: "'Inter', sans-serif" }}>ms</span>}
            </div>
            <div style={{ fontSize: "0.65rem", color: speedColor, fontWeight: 700, marginTop: "0.3rem", fontFamily: "'Inter', sans-serif" }}>{speedLabel}</div>
          </div>
          <div style={{ ...statBox, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
            <div style={statLabel}>Last Checked</div>
            <div style={{ fontSize: "0.82rem", color: "#9ca3af", fontFamily: "'Inter', sans-serif", fontWeight: 500, lineHeight: 1.4 }}>
              {checkedAt ? checkedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "—"}
            </div>
            <button onClick={check} style={{ marginTop: "0.5rem", fontSize: "0.62rem", color: "#1d4f9c", background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", padding: 0, transition: "color 0.2s" }}
              onMouseOver={e => e.target.style.color = "#5ba4fc"} onMouseOut={e => e.target.style.color = "#1d4f9c"}>
              Refresh ↺
            </button>
          </div>
        </div>

        <div style={{ background: "rgba(0,0,0,0.2)", padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.04)" }}>
          <div style={{ fontSize: "0.65rem", color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.75rem", fontWeight: 700, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>Response Latency</span>
            <span style={{ color: "#374151", fontWeight: 500, textTransform: "none", letterSpacing: 0 }}>auto-updates every 10s</span>
          </div>
          <MiniGraph points={history} height={60} valueFormatter={v => `${Math.round(v)}ms`} />
        </div>

        <div style={statBox}>
          <div style={{ ...statLabel, marginBottom: "0.8rem" }}>Current Architecture</div>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <span className="tag-chip">Oracle Cloud Servers</span>
            <span className="tag-chip muted">Python Backend API</span>
            <span className="tag-chip muted">Javscript Frontend API</span>
            <span className="tag-chip muted">React JSX UI</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Home View ─────────────────────────────────────────────────────────
function HomeView({ navigateToContact }) {
  const scrollToDownload = () => {
    document.getElementById("download")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fade-in">

      {/* HERO
          Horizontal padding is controlled by .hero-section CSS class (and its media queries).
          Only vertical padding is set inline so breakpoints can override left/right freely. */}
      <section
        className="hero-section"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          paddingTop: "11rem",
          paddingBottom: "4rem",
          position: "relative",
        }}
      >
        <div className="dot-grid" />
        <div style={{ position: "absolute", top: "8rem", left: "2rem", width: 80, height: 80, borderTop: "1px solid rgba(29,79,156,0.4)", borderLeft: "1px solid rgba(29,79,156,0.4)", pointerEvents: "none", zIndex: 1 }} />
        <div style={{ position: "absolute", bottom: "2rem", right: "2rem", width: 80, height: 80, borderBottom: "1px solid rgba(29,79,156,0.25)", borderRight: "1px solid rgba(29,79,156,0.25)", pointerEvents: "none", zIndex: 1 }} />

        {/* hero-grid class: single column below 900px via media query */}
        <div className="hero-grid">

          <div className="hero-text-col">
            <div className="fade-in-1" style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
              <div style={{ width: 32, height: 2, background: "#5ba4fc", borderRadius: 2, flexShrink: 0 }} />
              <span style={{ fontSize: "0.8rem", letterSpacing: "0.15em", color: "#5ba4fc", textTransform: "uppercase", fontWeight: 700, fontFamily: "'Inter', sans-serif" }}>One weather app to rule them all</span>
            </div>

            <h1 className="kanit fade-in-2" style={{ fontWeight: 800, fontSize: "clamp(3rem, 6vw, 5rem)", lineHeight: 1.05, color: "#fff", marginBottom: "2rem" }}>
              Forecasting<br />
              <span style={{ background: "linear-gradient(90deg, #5ba4fc, #a8d4ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>for You.</span>
            </h1>

            <p className="fade-in-3" style={{ fontSize: "1.1rem", lineHeight: 1.85, color: "#6b7280", marginBottom: "3rem", fontWeight: 300 }}>
              Designed with both atmospheric scientists and the public in mind, Mesonetica Flash aggregates the world's best environmental data into a single, actionable interface.
            </p>

            <div className="fade-in-4" style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
              <a href="https://mesonetica-flash.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn-action">
                Launch Web App
              </a>
              <button onClick={scrollToDownload} className="btn-secondary">
                Get the App ↓
              </button>
              <a href="#capabilities" className="btn-ghost">
                Learn More
              </a>
            </div>
          </div>

          <StatusCard />
        </div>
      </section>

      <div className="section-divider" />

      {/* CAPABILITIES */}
      <section id="capabilities" style={{ padding: "8rem 2rem", position: "relative", zIndex: 1, background: "linear-gradient(180deg, #060c14 0%, #080e1a 100%)" }}>
        <div className="dot-grid" style={{ opacity: 0.5 }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: "5rem" }}>
            <h2 className="kanit" style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#fff", lineHeight: 1.1, marginBottom: "1rem" }}>
              Ever evolving,<br />just like the weather.
            </h2>
            <p style={{ maxWidth: 520, margin: "0 auto", fontSize: "1.05rem", color: "#6b7280", fontWeight: 300, lineHeight: 1.8 }}>
              Any environment you'd ever need a dashboard for, Mesonetica Flash has you covered.
            </p>
          </div>

          <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem" }}>
            {[
              { icon: "☀︎", title: "All of the Data, All of the Time", body: "Mesonetica Flash assimiliates data from the top sources of atmospheric and geospheric data into one unified app. No more switching between apps or websites to find what you're looking for." },
              { icon: "𐦂𖨆𐀪", title: "Made for Everyone", body: "Whether you're just looking to plan an outing, a seasoned meteorologist checking the latest models, or just wanting to learn something new, Mesonetica Flash has what you need." },
              { icon: "🛠", title: "Built in Public", body: "Mesonetica Flash is actively being formed. Track bug fixes, upcoming features, and the long-term roadmap directly on the development ledger.", link: { href: "https://tinyurl.com/mesoflashdev", label: "View Dev Plans ↗" } },
              { icon: "🌧", title: "The Start of Something Big", body: "Mesonetica Flash is the groundwork for an expansive net of hyper-local forecasting points intended to bring you the most accurate, local forecast." },
            ].map(({ icon, title, body, link }, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{icon}</div>
                <h3 className="kanit" style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem", color: "#fff" }}>{title}</h3>
                <p style={{ color: "#6b7280", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: link ? "1.5rem" : 0 }}>{body}</p>
                {link && (
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ whiteSpace: "nowrap", marginTop: "0.5rem" }}>
                    {link.label}
                  </a>
                )}
              </div>
            ))}
          </div>

          <div id="download" className="download-banner">
            <div style={{ flex: "1 1 300px", position: "relative", zIndex: 1, textAlign: "left" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", background: "rgba(29,79,156,0.15)", border: "1px solid rgba(29,79,156,0.3)", padding: "0.3rem 0.8rem", borderRadius: "50px" }}>
                <div className="status-dot" style={{ width: 6, height: 6, background: "#5ba4fc", boxShadow: "0 0 6px rgba(91,164,252,0.7)" }} />
                <span style={{ fontSize: "0.7rem", color: "#5ba4fc", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700, fontFamily: "'Inter', sans-serif" }}>Beta Open Now</span>
              </div>
              <h3 className="kanit" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "#fff", marginBottom: "0.75rem", lineHeight: 1.15 }}>
                Download Mesonetica Flash<br />for iOS and Android
              </h3>
              <p style={{ color: "#6b7280", fontSize: "0.95rem", lineHeight: 1.75, maxWidth: 480 }}>
                User feedback is one of the most important things to a developer. Who uses an app if they don't like it? Now you can shape the weather app you want to use.
              </p>
            </div>
            <div className="btn-group" style={{ flex: "0 0 auto", position: "relative", zIndex: 1 }}>
              <a href="https://testflight.apple.com/join/DCYUFEnF" target="_blank" rel="noopener noreferrer" className="btn-action" style={{ whiteSpace: "nowrap" }}>
                Download on iOS ↗
              </a>
              <button
                className="btn-secondary"
                style={{ whiteSpace: "nowrap" }}
                onClick={() => navigateToContact({
                  subject: "Mesonetica Flash for Android",
                  message: "Hey, I'm interested in Mesonetica Flash for Android. How can I get it?"
                })}>
                Inquire about Android ↗
              </button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

// ─── Contact View ──────────────────────────────────────────────────────
function ContactView({ prefill }) {
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(prefill?.subject || "");
  const [message, setMessage] = useState(prefill?.message || "");
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!email.trim()) return;
    const sub = encodeURIComponent(subject || "Mesonetica Contact");
    const bod = encodeURIComponent(`From: ${email}\n\n${message}`);
    window.location.href = `mailto:liamjohn@epikliam.com?subject=${sub}&body=${bod}`;
    setSent(true);
  };

  return (
    <div className="fade-in" style={{ maxWidth: 680, margin: "0 auto", padding: "10rem 2rem 6rem", position: "relative", zIndex: 1 }}>
      <div className="dot-grid" style={{ opacity: 0.4 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem", background: "rgba(29,79,156,0.08)", border: "1px solid rgba(29,79,156,0.2)", padding: "0.35rem 1rem", borderRadius: "50px" }}>
          <span style={{ fontSize: "0.72rem", letterSpacing: "0.15em", color: "#5ba4fc", textTransform: "uppercase", fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>Get in Touch</span>
        </div>

        <h1 className="kanit" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 800, color: "#fff", marginBottom: "0.75rem", lineHeight: 1.1 }}>Contact</h1>
        <p style={{ color: "#6b7280", fontSize: "1rem", maxWidth: 480, lineHeight: 1.8, marginBottom: "3rem" }}>
          Questions, feedback, or just want to get involved? Send a message and it'll land directly in the inbox.
        </p>

        {sent ? (
          <div style={{ background: "rgba(29,79,156,0.1)", border: "1px solid rgba(29,79,156,0.3)", borderRadius: "10px", padding: "3.5rem 2rem", textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✓</div>
            <h3 className="kanit" style={{ color: "#fff", fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.6rem" }}>Opening your mail app…</h3>
            <p style={{ color: "#6b7280", fontSize: "0.88rem", lineHeight: 1.7 }}>
              Your default mail client should have opened with the message pre-filled.<br />
              If nothing opened, email <span style={{ color: "#5ba4fc" }}>liamjohn@epikliam.com</span> directly.
            </p>
          </div>
        ) : (
          <div className="feature-card" style={{ padding: "2.5rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <label className="contact-label">Your Email <span style={{ color: "#ef4444" }}>*</span></label>
              <input type="email" className="contact-input" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
              <label className="contact-label">
                Subject
                {prefill?.subject && (
                  <span style={{ marginLeft: "0.5rem", color: "#1d4f9c", fontSize: "0.65rem", fontWeight: 700, background: "rgba(29,79,156,0.15)", padding: "0.15rem 0.5rem", borderRadius: "4px", border: "1px solid rgba(29,79,156,0.3)" }}>Pre-filled</span>
                )}
              </label>
              <input type="text" className="contact-input" placeholder="What's on your mind?" value={subject} onChange={e => setSubject(e.target.value)} />
            </div>
            <div>
              <label className="contact-label">
                Message
                {prefill?.message && (
                  <span style={{ marginLeft: "0.5rem", color: "#1d4f9c", fontSize: "0.65rem", fontWeight: 700, background: "rgba(29,79,156,0.15)", padding: "0.15rem 0.5rem", borderRadius: "4px", border: "1px solid rgba(29,79,156,0.3)" }}>Pre-filled</span>
                )}
              </label>
              <textarea className="contact-input" placeholder="Your message…" rows={5} value={message} onChange={e => setMessage(e.target.value)} />
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", paddingTop: "0.75rem", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: "0.73rem", color: "#374151", fontFamily: "'Inter', sans-serif", lineHeight: 1.5 }}>
                Sends via your mail app to<br /><span style={{ color: "#4b5563" }}>liamjohn@epikliam.com</span>
              </span>
              <button className="btn-action" onClick={handleSubmit} disabled={!email.trim()} style={{ opacity: email.trim() ? 1 : 0.4, cursor: email.trim() ? "pointer" : "not-allowed" }}>
                Send Message ↗
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Attributions View ─────────────────────────────────────────────────
function AttributionsView() {
  const usAgencies = [
    { name: "National Oceanic and Atmospheric Administration (NOAA)", url: "https://www.noaa.gov/" },
    { name: "National Weather Service (NWS)", url: "https://www.weather.gov/" },
    { name: "Aviation Weather Center (AWC)", url: "https://aviationweather.gov/" },
    { name: "National Centers for Environmental Prediction (NCEP)", url: "https://www.ncep.noaa.gov/" },
    { name: "National Operational Model Archive and Distribution System (NOMADS)", url: "https://nomads.ncep.noaa.gov/" },
    { name: "Federal Aviation Administration (FAA)", url: "https://www.faa.gov/" },
    { name: "United States Geological Survey (USGS)", url: "https://www.usgs.gov/" },
    { name: "National Aeronautics and Space Administration (NASA)", url: "https://www.nasa.gov" },
  ];
  const intlAgencies = [{ name: "European Centre for Medium-Range Weather Forecasts (ECMWF)", url: "https://www.ecmwf.int/" }];
  const openSource = [
    { name: "CesiumJS", url: "https://cesium.com/platform/cesiumjs/" },
    { name: "React", url: "https://react.dev/" },
    { name: "Leaflet", url: "https://leafletjs.com/" },
    { name: "React Leaflet", url: "https://react-leaflet.js.org/" },
    { name: "Tailwind CSS", url: "https://tailwindcss.com/" },
    { name: "Vite", url: "https://vitejs.dev/" },
    { name: "OpenStreetMap", url: "https://www.openstreetmap.org/" },
  ];
  const betaTesters = [
    "Lukas Taylor", "Kai Taylor", "Jeremy Walsworth", "Alessa Klunk - Aviation Weather",
    "Ainsley Helgerson - Space Weather", "Clayton Loughary - UX", "Luca Ostuni - International",
    "Ramie John", "Katherine Clark", "Lucas Laffin", "Derek Roth", "Tammy Hayward",
    "Chandler Zuck", "Jack Cowan", "Sarah Strazzo", "Palmer Gilliard", "Samuel McDowell", "Kyra Jensen",
    "Erin Rhoden", "Alexis Peshenohoff", "Nick Krazsnavolgyi", "Sara King Kranz", "Tucker Lehtonen", "Rob Eicher",
  ];

  return (
    <div className="fade-in" style={{ maxWidth: 1200, margin: "0 auto", padding: "10rem 2rem 6rem", position: "relative", zIndex: 1 }}>
      <div style={{ marginBottom: "4rem", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem", background: "rgba(29,79,156,0.08)", border: "1px solid rgba(29,79,156,0.2)", padding: "0.35rem 1rem", borderRadius: "50px" }}>
          <span style={{ fontSize: "0.72rem", letterSpacing: "0.15em", color: "#5ba4fc", textTransform: "uppercase", fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>Credits</span>
        </div>
        <h1 className="kanit" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 800, color: "#fff", marginBottom: "1rem", lineHeight: 1.1 }}>Attributions & Credits</h1>
        <p style={{ color: "#6b7280", fontSize: "1.05rem", maxWidth: 600, lineHeight: 1.8, margin: "0 auto" }}>
          The brilliant people, organizations, and open-source projects that make Mesonetica Flash possible.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {[
            { flag: "🇺🇸", title: "United States Agencies", items: usAgencies },
            { flag: "🌍", title: "International", items: intlAgencies },
            { flag: "💻", title: "Open Source Software", items: openSource },
          ].map(({ flag, title, items }) => (
            <div key={title} className="attr-card">
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                <div style={{ width: 40, height: 40, borderRadius: "8px", background: "rgba(29,79,156,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", border: "1px solid rgba(29,79,156,0.3)", flexShrink: 0 }}>{flag}</div>
                <h3 className="kanit" style={{ fontSize: "1.1rem", fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.05em", margin: 0 }}>{title}</h3>
              </div>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {items.map((a, i) => (
                  <li key={i}>
                    <a href={a.url} target="_blank" rel="noreferrer"
                      style={{ color: "#6b7280", textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" }}
                      onMouseOver={e => e.target.style.color = "#5ba4fc"}
                      onMouseOut={e => e.target.style.color = "#6b7280"}>
                      {a.name} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div style={{ padding: "0 1rem", fontSize: "0.78rem", color: "#374151", fontStyle: "italic", lineHeight: 1.6 }}>
            All data is retrieved via public API endpoints and provided "as is". Not endorsed by or affiliated with the above agencies.
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div className="attr-card" style={{ borderTop: "3px solid #1d4f9c" }}>
            <div style={{ marginBottom: "2rem" }}>
              <h3 className="kanit" style={{ fontSize: "1.5rem", fontWeight: 700, color: "#fff", margin: "0 0 0.5rem 0" }}>The Testers</h3>
              <p style={{ color: "#6b7280", fontSize: "0.88rem", lineHeight: 1.6 }}>A massive thank you to the beta testers and feedback givers who shaped this platform.</p>
            </div>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              {betaTesters.map((tester, i) => {
                const parts = tester.split(" - ");
                const name = parts[0]; const tag = parts[1];
                return (
                  <li key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.7rem", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <span style={{ color: "#d1d5db", fontWeight: 500, fontSize: "0.9rem" }}>{name}</span>
                    {tag && <span className="tag-chip" style={{ fontSize: "0.65rem", borderRadius: "50px" }}>{tag}</span>}
                  </li>
                );
              })}
            </ul>
            <div style={{ marginTop: "2rem", padding: "1.5rem", background: "rgba(0,0,0,0.25)", borderRadius: "8px", border: "1px dashed rgba(29,79,156,0.2)", textAlign: "center" }}>
              <div style={{ fontSize: "0.82rem", color: "#4b5563", marginBottom: "1rem", lineHeight: 1.6 }}>
                If I missed your name, please let me know. TestFlight only shows "Anonymous Public Link".
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────
function Footer({ setActive }) {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", background: "#060c14", padding: "5rem 2rem 2rem", position: "relative", zIndex: 10 }}>
      <div className="dot-grid" style={{ opacity: 0.3 }} />
      <div className="footer-grid" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", alignItems: "center", position: "relative", zIndex: 1 }}>
        <div>
          <button onClick={() => setActive("home")} className="nav-brand" style={{ marginBottom: "1.2rem" }}>
            <img src="/meso_wo2.png" alt="Mesonetica Icon" style={{ height: "50px", width: "auto", objectFit: "contain", display: "block" }} />
            <img src="/meso_kanit_wo_ds.png" alt="Mesonetica" style={{ height: "60px", width: "auto", objectFit: "contain", display: "block", marginLeft: "0.2rem" }} />
          </button>
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <a href="https://mesonetica-flash.vercel.app/" target="_blank" rel="noopener noreferrer"
              style={{ color: "#6b7280", textDecoration: "none", fontSize: "0.82rem", fontWeight: 500, transition: "color 0.2s" }}
              onMouseOver={e => e.target.style.color = "#5ba4fc"} onMouseOut={e => e.target.style.color = "#6b7280"}>Flash App ↗</a>
            <button onClick={() => setActive("contact")}
              style={{ color: "#6b7280", background: "none", border: "none", cursor: "pointer", fontSize: "0.82rem", fontWeight: 500, fontFamily: "'Inter', sans-serif", transition: "color 0.2s" }}
              onMouseOver={e => e.target.style.color = "#5ba4fc"} onMouseOut={e => e.target.style.color = "#6b7280"}>Contact</button>
          </div>
        </div>

        <div className="footer-right" style={{ justifySelf: "end", textAlign: "right" }}>
          <div style={{ marginBottom: "1.5rem" }}>
            <span style={{ fontSize: "0.72rem", color: "#374151", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600 }}>Project Of</span>
          </div>
          <a href="https://www.epikliam.com" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block" }}>
            <img src="/epikliamstock.png" alt="epikliam stock"
              style={{ height: "60px", width: "auto", objectFit: "contain", display: "block", opacity: 0.7, transition: "opacity 0.2s ease" }}
              onMouseOver={e => e.target.style.opacity = 1} onMouseOut={e => e.target.style.opacity = 0.7} />
          </a>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "4rem auto 0", borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", color: "#374151", fontSize: "0.78rem", flexWrap: "wrap", gap: "1rem", position: "relative", zIndex: 1 }}>
        <span>© 2026 Mesonetica / epikliam. All rights reserved.</span>
        <span style={{ letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "0.7rem" }}>Observation · Analysis · Presentation · Action</span>
      </div>
    </footer>
  );
}

// ─── App Root ──────────────────────────────────────────────────────────
export default function MesoneticaApp() {
  const [active, setActive] = useState("home");
  const [contactPrefill, setPrefill] = useState(null);

  const navigateToContact = (prefill = null) => {
    setPrefill(prefill);
    setActive("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSetActive = (page) => {
    if (page !== "contact") setPrefill(null);
    setActive(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{FONTS}</style>
      <style>{STYLES}</style>
      <div className="weather-gradient">
        <div style={{ position: "fixed", top: "10%", left: "5%", width: "45vw", height: "45vw", background: "radial-gradient(circle, rgba(29,79,156,0.12) 0%, transparent 65%)", borderRadius: "50%", filter: "blur(60px)", animation: "float 16s infinite ease-in-out", pointerEvents: "none", zIndex: 0 }} />
        <div style={{ position: "fixed", bottom: "5%", right: "0%", width: "55vw", height: "55vw", background: "radial-gradient(circle, rgba(13,40,90,0.15) 0%, transparent 60%)", borderRadius: "50%", filter: "blur(80px)", animation: "pulseGlow 12s infinite alternate ease-in-out", pointerEvents: "none", zIndex: 0 }} />

        <Navbar active={active} setActive={handleSetActive} />

        <main>
          {active === "home" && <HomeView navigateToContact={navigateToContact} />}
          {active === "attributions" && <AttributionsView />}
          {active === "contact" && <ContactView prefill={contactPrefill} />}
        </main>

        <Footer setActive={handleSetActive} />
      </div>
    </>
  );
}