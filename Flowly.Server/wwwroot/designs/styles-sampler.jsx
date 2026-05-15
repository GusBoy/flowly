// Four radically different aesthetics, one screen each.

// ============= 1. CRT TERMINAL =============
function StyleCRT() {
  const green = '#33ff66';
  const dim = '#1a8033';
  const bg = '#0a1410';
  return (
    <div style={{
      width: 1200, height: 760, background: bg,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      color: green, position: 'relative', overflow: 'hidden',
      textShadow: `0 0 4px ${green}66`,
    }}>
      {/* scanlines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 10,
        background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 3px)',
      }} />
      {/* vignette */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 11,
        background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.55) 100%)',
      }} />
      <div style={{ padding: '14px 22px', borderBottom: `1px solid ${dim}`, display: 'flex', gap: 22, fontSize: 12 }}>
        <span style={{ fontWeight: 700 }}>FLOWLY//TERM</span>
        <span>v2.4.1</span>
        <span style={{ opacity: 0.6 }}>tty0</span>
        <span style={{ flex: 1 }} />
        <span>CPU 4%</span>
        <span>MEM 218M</span>
        <span>UPTIME 14d</span>
        <span style={{ animation: 'crt-blink 1s infinite' }}>● REC</span>
      </div>
      <div style={{ padding: 22, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, height: 'calc(100% - 44px)', fontSize: 12, lineHeight: 1.5 }}>
        <div>
          <pre style={{ margin: 0, color: green, fontSize: 11, lineHeight: 1.2 }}>{String.raw`
 ███████╗██╗      ██████╗ ██╗    ██╗██╗  ██╗   ██╗
 ██╔════╝██║     ██╔═══██╗██║    ██║██║  ╚██╗ ██╔╝
 █████╗  ██║     ██║   ██║██║ █╗ ██║██║   ╚████╔╝ 
 ██╔══╝  ██║     ██║   ██║██║███╗██║██║    ╚██╔╝  
 ██║     ███████╗╚██████╔╝╚███╔███╔╝███████╗██║   
 ╚═╝     ╚══════╝ ╚═════╝  ╚══╝╚══╝ ╚══════╝╚═╝   
`}</pre>
          <div style={{ marginTop: 16, borderTop: `1px dashed ${dim}`, paddingTop: 10 }}>
            <div style={{ opacity: 0.6, marginBottom: 4 }}>{'>'} flowly status --apps</div>
            {[
              ['clipmind     ',  '1,842,041', 'OK', '↑8.2%'],
              ['bulk-mailer  ',  '  412,088', 'OK', '↑1.1%'],
              ['email-extract',  '  184,203', 'OK', '↓3.4%'],
            ].map(r => (
              <div key={r[0]} style={{ display: 'grid', gridTemplateColumns: '140px 100px 40px 60px', gap: 8 }}>
                <span>{r[0]}</span><span style={{ textAlign: 'right' }}>{r[1]}</span>
                <span style={{ color: green }}>[{r[2]}]</span>
                <span style={{ color: r[3][0] === '↑' ? green : '#ffaa33', textAlign: 'right' }}>{r[3]}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14 }}>
            <div style={{ opacity: 0.6 }}>{'>'} flowly tail --live</div>
            {[
              '[18:42:11] export_completed       clipmind/u_9f2a',
              '[18:42:09] video_import           clipmind/u_0c11',
              '[18:42:08] campaign_created       bulk-mailer/u_4b8e',
              '[18:42:05] subscription_started   clipmind/u_7dd0  $$$',
              '[18:41:58] export_failed          clipmind/u_8dda  !!',
            ].map((l,i) => <div key={i} style={{ opacity: 1 - i * 0.12 }}>{l}</div>)}
            <div style={{ marginTop: 4 }}>▌</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* ASCII chart */}
          <div style={{ border: `1px solid ${dim}`, padding: 10 }}>
            <div style={{ opacity: 0.7 }}>DAU · 14d ─────────────────────────────</div>
            <pre style={{ margin: '8px 0 0', color: green, fontSize: 11, lineHeight: 1.1 }}>{`13k ┤                            ██ ██ ██
12k ┤                   ██ ██ ██ ██ ██ ██
11k ┤          ██ ██ ██ ██ ██ ██ ██ ██ ██
10k ┤ ██ ██ ██ ██ ██ ██ ██ ██ ██ ██ ██ ██
    └──────────────────────────────────────
     10  11  12  13  14  15  16  17  18  19  20  21  22  23`}</pre>
          </div>
          <div style={{ border: `1px solid ${dim}`, padding: 10, flex: 1 }}>
            <div style={{ opacity: 0.7, marginBottom: 6 }}>AI::ANALYST ─────────────────────────</div>
            <div style={{ opacity: 0.8 }}>{'>'} why did monday drop?</div>
            <div style={{ marginTop: 8 }}>
              &gt; parsing 847,203 events...<br/>
              &gt; anomaly detected: onboarding_complete<br/>
              &nbsp;&nbsp;-31% vs baseline on 2026-04-20<br/>
              &gt; correlated with app_store_feature event<br/>
              &nbsp;&nbsp;(unqualified traffic +340%)<br/>
              <br/>
              &gt; recommendation: FILTER ASO cohort<br/>
              &nbsp;&nbsp;from conversion metrics<br/>
            </div>
            <div style={{ marginTop: 10, borderTop: `1px dashed ${dim}`, paddingTop: 8 }}>
              [F1] drill  [F2] pin  [F3] alert  [F4] share
            </div>
            <div style={{ marginTop: 10 }}>
              <span style={{ opacity: 0.6 }}>query{'>'} </span>
              <span style={{ animation: 'crt-blink 1s infinite' }}>█</span>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes crt-blink { 50% { opacity: 0.2; } }`}</style>
    </div>
  );
}

// ============= 2. SWISS / DIETER RAMS =============
function StyleSwiss() {
  const ink = '#111';
  const red = '#e63312';
  return (
    <div style={{ width: 1200, height: 760, background: '#f5f5f2', fontFamily: 'Helvetica, "Helvetica Neue", Arial, sans-serif', color: ink, padding: 60, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gridTemplateRows: 'repeat(8, 1fr)', gap: 0, position: 'relative' }}>
      {/* Header row */}
      <div style={{ gridColumn: '1 / 13', gridRow: '1 / 2', display: 'flex', alignItems: 'baseline', borderBottom: `1px solid ${ink}`, paddingBottom: 12 }}>
        <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.3 }}>Flowly</span>
        <span style={{ fontSize: 12, marginLeft: 24, letterSpacing: 2, textTransform: 'uppercase' }}>Overview</span>
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: 11, letterSpacing: 1, opacity: 0.5 }}>23.04.26 · 18:42</span>
      </div>

      {/* Huge primary number */}
      <div style={{ gridColumn: '1 / 7', gridRow: '2 / 6', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingRight: 30 }}>
        <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.5 }}>01 · Daily actives</div>
        <div style={{ fontSize: 180, fontWeight: 300, letterSpacing: -6, lineHeight: 1, marginTop: 8 }}>12,847</div>
        <div style={{ fontSize: 13, marginTop: 10, display: 'flex', gap: 18, letterSpacing: 0.2 }}>
          <span style={{ color: red }}>+8.2%</span>
          <span style={{ opacity: 0.5 }}>vs previous 14 days</span>
        </div>
      </div>

      {/* Stat grid */}
      <div style={{ gridColumn: '7 / 13', gridRow: '2 / 4', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderLeft: `1px solid ${ink}`, paddingLeft: 30 }}>
        {[['02', 'Events 24h', '2.4M'], ['03', 'Sessions', '38k'], ['04', 'Subscribers', '218']].map(([n, l, v]) => (
          <div key={n}>
            <div style={{ fontSize: 10, letterSpacing: 2, opacity: 0.5 }}>{n}</div>
            <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.6, marginTop: 4 }}>{l}</div>
            <div style={{ fontSize: 44, fontWeight: 300, letterSpacing: -1, marginTop: 8 }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ gridColumn: '7 / 13', gridRow: '4 / 6', borderLeft: `1px solid ${ink}`, borderTop: `1px solid ${ink}`, paddingLeft: 30, paddingTop: 14 }}>
        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.5 }}>05 · Trend, 14d</div>
        <svg width="100%" height="80%" viewBox="0 0 400 120" preserveAspectRatio="none" style={{ marginTop: 10 }}>
          <polyline fill="none" stroke={ink} strokeWidth="1.2"
            points="0,90 28,85 56,80 84,78 112,72 140,70 168,66 196,62 224,58 252,54 280,48 308,44 336,38 364,32" />
          <circle cx="364" cy="32" r="4" fill={red} />
        </svg>
      </div>

      {/* Apps table — minimal */}
      <div style={{ gridColumn: '1 / 9', gridRow: '6 / 9', borderTop: `1px solid ${ink}`, paddingTop: 20 }}>
        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.5, marginBottom: 14 }}>06 · Apps</div>
        <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse', letterSpacing: 0.2 }}>
          <thead>
            <tr style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.5 }}>
              <th style={{ textAlign: 'left', padding: '4px 0', fontWeight: 400 }}>Name</th>
              <th style={{ textAlign: 'right', fontWeight: 400 }}>Events</th>
              <th style={{ textAlign: 'right', fontWeight: 400 }}>Users</th>
              <th style={{ textAlign: 'right', fontWeight: 400 }}>Sessions</th>
              <th style={{ textAlign: 'right', fontWeight: 400 }}>Δ</th>
            </tr>
          </thead>
          <tbody>
            {[['ClipMind','1,842,041','8,412','24,104','+8.2%'],['Bulk Mailer Pro','412,088','2,810','9,448','+1.1%'],['Email Extractor','184,203','1,625','4,812','−3.4%']].map(r => (
              <tr key={r[0]} style={{ borderTop: `1px solid ${ink}22` }}>
                <td style={{ padding: '12px 0' }}>{r[0]}</td>
                <td style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{r[1]}</td>
                <td style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{r[2]}</td>
                <td style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{r[3]}</td>
                <td style={{ textAlign: 'right', color: r[4][0] === '+' ? red : ink }}>{r[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI quote block — very restrained */}
      <div style={{ gridColumn: '9 / 13', gridRow: '6 / 9', borderTop: `1px solid ${ink}`, borderLeft: `1px solid ${ink}`, paddingTop: 20, paddingLeft: 30 }}>
        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.5, marginBottom: 14 }}>07 · Note</div>
        <div style={{ fontSize: 16, lineHeight: 1.5, letterSpacing: 0.1 }}>
          iPhone converts at <span style={{ color: red }}>8.4%</span> on the paywall. iPad at 3.6%.
          Filter for sessions over 90s and the gap narrows to 1.3×.
        </div>
        <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.4, marginTop: 20 }}>— AI, 18.42</div>
      </div>
    </div>
  );
}

// ============= 3. HUD / SPACECRAFT =============
function StyleHUD() {
  const cyan = '#5dfdfb';
  const amber = '#ffb84a';
  const dim = '#2a5a6a';
  const bg = '#050b12';
  return (
    <div style={{
      width: 1200, height: 760, background: `radial-gradient(ellipse at 30% 20%, #0a1a26 0%, ${bg} 70%)`,
      fontFamily: '"JetBrains Mono", monospace', color: cyan, position: 'relative', overflow: 'hidden',
    }}>
      {/* Grid overlay */}
      <svg style={{ position: 'absolute', inset: 0, opacity: 0.15 }} width="100%" height="100%">
        <defs>
          <pattern id="hud-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={cyan} strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hud-grid)" />
      </svg>

      {/* Top bar */}
      <div style={{ padding: '12px 20px', borderBottom: `1px solid ${dim}`, display: 'flex', alignItems: 'center', gap: 24, fontSize: 11, letterSpacing: 2 }}>
        <span style={{ color: cyan, fontWeight: 700, textShadow: `0 0 8px ${cyan}` }}>◈ FLOWLY · OPS</span>
        <span style={{ color: amber }}>● ONLINE</span>
        <span style={{ opacity: 0.6 }}>LAT 12ms · UPLINK STABLE</span>
        <span style={{ flex: 1 }} />
        <span>T+ 14D 03:42:11</span>
      </div>

      <div style={{ padding: 20, display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr', gap: 16, height: 'calc(100% - 44px)' }}>
        {/* Left panel — vitals */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <HUDPanel title="VITALS">
            {[['DAU','12,847','nominal'],['SESSIONS','38,201','nominal'],['CONV','6.7%','watch'],['CRASH','0.12%','nominal']].map(([l,v,s]) => (
              <div key={l} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 9, letterSpacing: 2, opacity: 0.6 }}>{l}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <span style={{ fontSize: 24, color: cyan, textShadow: `0 0 6px ${cyan}80` }}>{v}</span>
                  <span style={{ fontSize: 9, color: s === 'watch' ? amber : cyan, letterSpacing: 1 }}>[{s.toUpperCase()}]</span>
                </div>
              </div>
            ))}
          </HUDPanel>
          <HUDPanel title="APPS · FLEET" flex>
            {[['CLIPMIND','████████████','8,412'],['BULKMAIL','████░░░░░░░░','2,810'],['EMAILEXT','██░░░░░░░░░░','1,625']].map(r => (
              <div key={r[0]} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 11, display: 'flex', justifyContent: 'space-between' }}><span>{r[0]}</span><span style={{ color: amber }}>{r[2]}</span></div>
                <div style={{ fontSize: 14, color: cyan, letterSpacing: -1 }}>{r[1]}</div>
              </div>
            ))}
          </HUDPanel>
        </div>

        {/* Center — radar + main chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <HUDPanel title="EVENT RADAR · LIVE" flex>
            <div style={{ position: 'relative', width: '100%', paddingBottom: '60%' }}>
              <svg viewBox="-100 -60 200 120" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                {[20, 40, 60, 80].map(r => <circle key={r} cx="0" cy="0" r={r/1.5} fill="none" stroke={cyan} strokeOpacity="0.2" strokeWidth="0.4" />)}
                <line x1="-80" y1="0" x2="80" y2="0" stroke={cyan} strokeOpacity="0.2" strokeWidth="0.4" />
                <line x1="0" y1="-55" x2="0" y2="55" stroke={cyan} strokeOpacity="0.2" strokeWidth="0.4" />
                {/* sweeper */}
                <path d="M 0 0 L 50 0 A 50 50 0 0 0 35 -35 Z" fill={cyan} fillOpacity="0.15" />
                {/* blips */}
                {[[-30,-20,3],[40,15,4],[-50,10,2],[20,-30,3],[10,5,5],[-10,25,2],[55,-5,3],[-45,-30,2]].map(([x,y,r],i) => (
                  <g key={i}>
                    <circle cx={x} cy={y} r={r} fill={cyan} opacity="0.8" />
                    <circle cx={x} cy={y} r={r*2.5} fill="none" stroke={cyan} strokeOpacity="0.3" />
                  </g>
                ))}
                {/* anomaly */}
                <circle cx="-45" cy="-30" r="4" fill={amber} />
                <circle cx="-45" cy="-30" r="10" fill="none" stroke={amber} strokeOpacity="0.6"><animate attributeName="r" from="4" to="16" dur="1.5s" repeatCount="indefinite"/><animate attributeName="opacity" from="0.8" to="0" dur="1.5s" repeatCount="indefinite"/></circle>
              </svg>
              <div style={{ position: 'absolute', top: 4, right: 6, fontSize: 10, color: amber, letterSpacing: 1 }}>⚠ 1 ANOMALY</div>
            </div>
          </HUDPanel>
          <HUDPanel title="FLOW · 60min">
            <svg width="100%" height="80" viewBox="0 0 400 80" preserveAspectRatio="none">
              <defs>
                <linearGradient id="hud-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={cyan} stopOpacity="0.6"/>
                  <stop offset="100%" stopColor={cyan} stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M 0 60 L 20 55 L 40 50 L 60 52 L 80 45 L 100 40 L 120 44 L 140 35 L 160 30 L 180 38 L 200 25 L 220 22 L 240 28 L 260 18 L 280 15 L 300 22 L 320 12 L 340 18 L 360 10 L 380 14 L 400 8 L 400 80 L 0 80 Z" fill="url(#hud-fill)" />
              <path d="M 0 60 L 20 55 L 40 50 L 60 52 L 80 45 L 100 40 L 120 44 L 140 35 L 160 30 L 180 38 L 200 25 L 220 22 L 240 28 L 260 18 L 280 15 L 300 22 L 320 12 L 340 18 L 360 10 L 380 14 L 400 8" fill="none" stroke={cyan} strokeWidth="1.5" style={{ filter: `drop-shadow(0 0 4px ${cyan})` }} />
            </svg>
          </HUDPanel>
        </div>

        {/* Right panel — AI + alerts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <HUDPanel title="AI ANALYST · ONLINE">
            <div style={{ fontSize: 11, lineHeight: 1.6, color: cyan }}>
              &gt; scanning 847k events...<br/>
              &gt; anomaly in ONBOARDING_COMPLETE<br/>
              &gt; severity: <span style={{ color: amber }}>MEDIUM</span><br/>
              &gt; confidence: 94.2%
            </div>
            <div style={{ marginTop: 10, padding: 8, border: `1px solid ${amber}`, background: `${amber}11`, fontSize: 11, color: amber }}>
              Monday drop correlates with ASO spike (+340%). Consider filtering.
            </div>
          </HUDPanel>
          <HUDPanel title="ALERTS · 3" flex>
            {[['CRIT','QUEUE > 10K'],['WARN','CRASH +0.8%'],['INFO','REPORT READY']].map(([l,t],i) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', borderBottom: i < 2 ? `1px dashed ${dim}` : 'none', fontSize: 11 }}>
                <span style={{ color: l === 'CRIT' ? '#ff4a4a' : l === 'WARN' ? amber : cyan, fontWeight: 700, minWidth: 40 }}>{l}</span>
                <span style={{ opacity: 0.8 }}>{t}</span>
              </div>
            ))}
            <div style={{ marginTop: 14, padding: 8, border: `1px solid ${cyan}`, fontSize: 11, textAlign: 'center', letterSpacing: 2, textShadow: `0 0 6px ${cyan}` }}>
              &gt; QUERY _
            </div>
          </HUDPanel>
        </div>
      </div>
    </div>
  );
}

function HUDPanel({ title, children, flex }) {
  const cyan = '#5dfdfb', dim = '#2a5a6a';
  return (
    <div style={{ border: `1px solid ${dim}`, background: 'rgba(10,26,38,0.4)', padding: 12, flex: flex ? 1 : 'none', position: 'relative' }}>
      {/* corner brackets */}
      {[{top:0,left:0},{top:0,right:0,rotate:90},{bottom:0,right:0,rotate:180},{bottom:0,left:0,rotate:270}].map((p,i) => (
        <svg key={i} width="10" height="10" style={{ position: 'absolute', ...p, transform: `rotate(${p.rotate||0}deg)` }}>
          <path d="M 0 0 L 10 0 M 0 0 L 0 10" stroke={cyan} strokeWidth="1.5" fill="none" />
        </svg>
      ))}
      <div style={{ fontSize: 10, letterSpacing: 3, color: cyan, opacity: 0.7, marginBottom: 10, textShadow: `0 0 4px ${cyan}80` }}>[ {title} ]</div>
      {children}
    </div>
  );
}

// ============= 4. BLUEPRINT =============
function StyleBlueprint() {
  const paper = '#1a3a6b';
  const line = '#a8d5f2';
  const white = '#e8f4ff';
  return (
    <div style={{ width: 1200, height: 760, background: paper, color: white, fontFamily: 'var(--wf-mono)', position: 'relative', overflow: 'hidden', border: `8px solid ${paper}`, outline: `2px solid ${line}`, outlineOffset: -4 }}>
      {/* blueprint grid */}
      <svg style={{ position: 'absolute', inset: 0, opacity: 0.18 }} width="100%" height="100%">
        <defs>
          <pattern id="bp-small" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={line} strokeWidth="0.4"/>
          </pattern>
          <pattern id="bp-large" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect width="100" height="100" fill="url(#bp-small)"/>
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke={line} strokeWidth="0.8"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bp-large)" />
      </svg>

      {/* Title cartouche bottom-right */}
      <div style={{ position: 'absolute', bottom: 20, right: 20, border: `1.5px solid ${line}`, background: paper, padding: 0, fontSize: 10, zIndex: 10 }}>
        <div style={{ borderBottom: `1.5px solid ${line}`, padding: '6px 12px', fontSize: 14, letterSpacing: 4, fontWeight: 700 }}>FLOWLY · DASH-001</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          <div style={{ borderRight: `1.5px solid ${line}`, padding: '6px 12px' }}><div style={{ opacity: 0.6 }}>SCALE</div>1:1</div>
          <div style={{ padding: '6px 12px' }}><div style={{ opacity: 0.6 }}>DATE</div>23.04.26</div>
          <div style={{ borderRight: `1.5px solid ${line}`, borderTop: `1.5px solid ${line}`, padding: '6px 12px' }}><div style={{ opacity: 0.6 }}>DRAWN</div>AI-01</div>
          <div style={{ borderTop: `1.5px solid ${line}`, padding: '6px 12px' }}><div style={{ opacity: 0.6 }}>REV</div>07</div>
          <div style={{ gridColumn: '1 / 3', borderTop: `1.5px solid ${line}`, padding: '6px 12px', letterSpacing: 2 }}>SHEET 01 OF 06</div>
        </div>
      </div>

      {/* Title */}
      <div style={{ padding: '28px 40px 20px', position: 'relative', zIndex: 5 }}>
        <div style={{ fontSize: 11, letterSpacing: 4, opacity: 0.7 }}>ASSEMBLY DRAWING · USER FLOW</div>
        <div style={{ fontSize: 42, letterSpacing: 2, fontWeight: 400, marginTop: 4, fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', textTransform: 'uppercase' }}>User Flow · Onboarding</div>
        <div style={{ fontSize: 12, opacity: 0.7, letterSpacing: 1, marginTop: 2 }}>app: clipmind · window: 14 days · cohort: 12,847</div>
      </div>

      {/* Main schematic: isometric-ish flow */}
      <svg style={{ position: 'absolute', top: 120, left: 40, width: 900, height: 480, zIndex: 5 }} viewBox="0 0 900 480">
        <g fill="none" stroke={line} strokeWidth="1.5">
          {/* 5 stages as rounded rectangles + arrows */}
          {[
            { x: 30, y: 200, w: 130, h: 80, label: 'INSTALL', v: '12,847', pct: '100%' },
            { x: 200, y: 200, w: 130, h: 80, label: 'ACCOUNT', v: '9,505', pct: '74%' },
            { x: 370, y: 200, w: 130, h: 80, label: 'FIRST VIDEO', v: '6,167', pct: '48%' },
            { x: 540, y: 200, w: 130, h: 80, label: 'FIRST EXPORT', v: '4,111', pct: '32%' },
            { x: 710, y: 200, w: 140, h: 80, label: 'SUBSCRIBED', v: '2,312', pct: '18%' },
          ].map((s, i) => (
            <g key={s.label}>
              <rect x={s.x} y={s.y} width={s.w} height={s.h} rx="3" />
              <text x={s.x + s.w/2} y={s.y + 24} textAnchor="middle" fill={white} fontSize="11" letterSpacing="2" stroke="none">{s.label}</text>
              <text x={s.x + s.w/2} y={s.y + 48} textAnchor="middle" fill={white} fontSize="20" fontWeight="700" stroke="none">{s.v}</text>
              <text x={s.x + s.w/2} y={s.y + 66} textAnchor="middle" fill={line} fontSize="10" stroke="none">{s.pct}</text>
              {i < 4 && <g>
                <path d={`M ${s.x + s.w} 240 L ${s.x + s.w + 40} 240`} markerEnd="url(#bp-arrow)" />
                <text x={s.x + s.w + 20} y={232} textAnchor="middle" fill={line} fontSize="9" stroke="none" opacity="0.7">
                  {['−26%','−35%','−33%','−44%'][i]}
                </text>
              </g>}
            </g>
          ))}
          {/* dimension lines */}
          <g strokeDasharray="4 3" opacity="0.6">
            <line x1="30" y1="320" x2="850" y2="320" />
            <line x1="30" y1="315" x2="30" y2="325" />
            <line x1="850" y1="315" x2="850" y2="325" />
            <text x="440" y="338" textAnchor="middle" fill={line} fontSize="11" stroke="none" letterSpacing="2">TOTAL: 18% CONVERSION · Δ = −82pp</text>
          </g>
          {/* callout for biggest drop */}
          <g opacity="0.9">
            <path d="M 600 130 L 600 200" strokeDasharray="3 3" />
            <circle cx="600" cy="130" r="4" fill={line} stroke="none" />
            <line x1="600" y1="130" x2="750" y2="90" />
            <rect x="730" y="60" width="150" height="60" fill={paper} />
            <text x="740" y="78" fill={line} fontSize="10" letterSpacing="2" stroke="none">⚑ CRITICAL DROP</text>
            <text x="740" y="94" fill={white} fontSize="11" stroke="none">step 3 → 4</text>
            <text x="740" y="108" fill={white} fontSize="11" stroke="none">export friction</text>
          </g>
        </g>
        <defs>
          <marker id="bp-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M 0 0 L 8 4 L 0 8 Z" fill={line} />
          </marker>
        </defs>
      </svg>

      {/* Legend top-right */}
      <div style={{ position: 'absolute', top: 28, right: 40, border: `1.5px solid ${line}`, padding: '10px 14px', fontSize: 10, letterSpacing: 2, zIndex: 10 }}>
        <div style={{ opacity: 0.7, marginBottom: 6 }}>LEGEND</div>
        <div>▭ STEP</div>
        <div>→ TRANSITION</div>
        <div>⚑ ANOMALY</div>
        <div>⟼ DIMENSION</div>
      </div>

      {/* Revision notes bottom-left */}
      <div style={{ position: 'absolute', bottom: 20, left: 20, border: `1.5px solid ${line}`, padding: '10px 14px', fontSize: 10, letterSpacing: 1, maxWidth: 280, zIndex: 10 }}>
        <div style={{ letterSpacing: 3, marginBottom: 6 }}>REV 07 · AI NOTES</div>
        <div style={{ opacity: 0.8, lineHeight: 1.5 }}>
          Step 3→4 friction identified: codec-missing error affects 8% of exports on macOS 14.3. Recommend hotfix before next ASO push.
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { StyleCRT, StyleSwiss, StyleHUD, StyleBlueprint });
