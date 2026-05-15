// Four more aesthetics — v2 of the sampler

// ============= 5. MEMPHIS / 80s POSTMODERN =============
function StyleMemphis() {
  const pink = '#ff4aa3', teal = '#2ec4c4', yellow = '#ffd43b', black = '#1a1a1a', cream = '#fef6e4';
  return (
    <div style={{ width: 1200, height: 760, background: cream, fontFamily: '"Helvetica Neue", Arial, sans-serif', color: black, position: 'relative', overflow: 'hidden', padding: 32 }}>
      {/* Background confetti */}
      <svg style={{ position: 'absolute', inset: 0, opacity: 0.5 }} width="100%" height="100%">
        {/* squiggles */}
        <path d="M 80 140 q 20 -20 40 0 t 40 0 t 40 0" fill="none" stroke={pink} strokeWidth="3" />
        <path d="M 960 680 q 20 -15 40 0 t 40 0" fill="none" stroke={teal} strokeWidth="3" />
        {/* dots */}
        {Array.from({length: 18}).map((_,i) => <circle key={i} cx={80 + (i*67)%1040} cy={50 + ((i*173)%700)} r="3" fill={black} />)}
        {/* triangles */}
        <polygon points="1100,120 1140,120 1120,90" fill={yellow} />
        <polygon points="60,660 100,660 80,690" fill={pink} />
        {/* zigzag */}
        <polyline points="900,40 915,55 930,40 945,55 960,40 975,55 990,40" fill="none" stroke={black} strokeWidth="2" />
      </svg>

      {/* Big headline */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'inline-block', background: black, color: yellow, padding: '4px 14px', fontSize: 11, letterSpacing: 3, fontWeight: 700, transform: 'rotate(-1.5deg)' }}>
          FLOWLY · APRIL 23
        </div>
        <div style={{ fontSize: 90, fontWeight: 900, lineHeight: 0.9, letterSpacing: -3, marginTop: 14 }}>
          <span>today your apps did</span>
          <br/>
          <span style={{ background: yellow, padding: '0 8px', display: 'inline-block', transform: 'skewX(-6deg)', boxShadow: `6px 6px 0 ${black}` }}>2.4 MILLION</span>
          <span style={{ marginLeft: 18 }}>things.</span>
        </div>
      </div>

      {/* 3 big cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginTop: 40, position: 'relative', zIndex: 2 }}>
        {[
          { bg: pink, title: 'DAU', big: '12,847', sub: '+8.2% vs prev fortnight', rot: -2, pattern: 'dots' },
          { bg: teal, title: 'CONVERSION', big: '6.7%', sub: 'paywall → subscribed', rot: 1.5, pattern: 'stripes' },
          { bg: yellow, title: 'RETENTION D30', big: '11%', sub: 'march cohort', rot: -1, pattern: 'grid' },
        ].map(c => (
          <div key={c.title} style={{
            background: c.bg, border: `4px solid ${black}`,
            boxShadow: `8px 8px 0 ${black}`,
            padding: 22, transform: `rotate(${c.rot}deg)`,
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>{c.title}</div>
            <div style={{ fontSize: 72, fontWeight: 900, lineHeight: 1, letterSpacing: -2, marginTop: 8 }}>{c.big}</div>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 6 }}>{c.sub}</div>
            {/* decoration */}
            <svg style={{ position: 'absolute', bottom: -8, right: -8, width: 60, height: 60 }}>
              {c.pattern === 'dots' && Array.from({length: 9}).map((_,i) => <circle key={i} cx={(i%3)*20 + 10} cy={Math.floor(i/3)*20 + 10} r="3" fill={black}/>)}
              {c.pattern === 'stripes' && Array.from({length: 5}).map((_,i) => <line key={i} x1="0" y1={i*12} x2="60" y2={i*12 - 30} stroke={black} strokeWidth="2"/>)}
              {c.pattern === 'grid' && <g stroke={black} strokeWidth="1.5" fill="none"><path d="M 0 0 L 60 0 L 60 60 L 0 60 Z M 20 0 L 20 60 M 40 0 L 40 60 M 0 20 L 60 20 M 0 40 L 60 40"/></g>}
            </svg>
          </div>
        ))}
      </div>

      {/* AI speaker */}
      <div style={{ marginTop: 32, display: 'flex', gap: 20, alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
        <div style={{ width: 90, height: 90, background: teal, border: `3px solid ${black}`, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 42, fontWeight: 900, flexShrink: 0, boxShadow: `4px 4px 0 ${black}` }}>AI</div>
        <div style={{ flex: 1, background: '#fff', border: `3px solid ${black}`, padding: '16px 22px', position: 'relative', boxShadow: `4px 4px 0 ${black}` }}>
          <div style={{ position: 'absolute', left: -18, top: 24, width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderRight: `18px solid ${black}` }} />
          <div style={{ position: 'absolute', left: -14, top: 26, width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderRight: '14px solid #fff' }} />
          <div style={{ fontSize: 17, lineHeight: 1.4, fontWeight: 500 }}>
            iPhone converts <b style={{ background: yellow, padding: '0 4px' }}>2.3×</b> better than iPad on the paywall — but only on sessions over 90s. Filter out bounces and the gap narrows to <b>1.3×</b>. The problem is intent, not device.
          </div>
        </div>
      </div>
    </div>
  );
}

// ============= 6. JAPANESE ZEN / WABI-SABI =============
function StyleZen() {
  const paper = '#f4ede0', ink = '#1a1612', red = '#b33a3a';
  return (
    <div style={{ width: 1200, height: 760, background: paper, fontFamily: '"Noto Serif JP", Georgia, serif', color: ink, position: 'relative', overflow: 'hidden' }}>
      {/* Paper grain */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 30%, transparent 40%, rgba(139,115,85,0.08) 100%)', pointerEvents: 'none' }} />
      {/* ink stain */}
      <svg style={{ position: 'absolute', top: 60, left: 560, width: 180, height: 180, opacity: 0.08 }} viewBox="0 0 100 100">
        <path d="M 50 10 Q 30 20 25 45 Q 15 60 30 75 Q 45 90 65 82 Q 85 70 80 50 Q 78 25 50 10" fill={ink} />
      </svg>

      {/* Vertical title on left */}
      <div style={{ position: 'absolute', top: 60, left: 60, writingMode: 'vertical-rl', fontSize: 14, letterSpacing: 8, opacity: 0.6 }}>
        FLOWLY · 二〇二六年 四月
      </div>

      {/* Single brush-stroke hero number */}
      <div style={{ position: 'absolute', top: 120, left: 160, right: 480 }}>
        <div style={{ fontSize: 10, letterSpacing: 4, opacity: 0.5, textTransform: 'uppercase' }}>today · 今日</div>
        <div style={{ fontSize: 240, fontWeight: 200, letterSpacing: -10, lineHeight: 0.9, marginTop: 8, fontFamily: 'Georgia, serif' }}>
          <span>12,847</span>
        </div>
        <div style={{ display: 'flex', gap: 4, alignItems: 'baseline', marginTop: 12 }}>
          <div style={{ width: 60, height: 1, background: ink, opacity: 0.4 }} />
          <span style={{ fontSize: 13, letterSpacing: 2, opacity: 0.7, marginLeft: 10 }}>people · 人々</span>
          <span style={{ fontSize: 13, color: red, marginLeft: 'auto' }}>+8.2%</span>
        </div>
      </div>

      {/* Enso circle (imperfect brush circle) with a number inside */}
      <div style={{ position: 'absolute', top: 100, right: 100, width: 280, height: 280 }}>
        <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0 }}>
          <path d="M 50 10 A 40 40 0 1 1 20 25" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          <path d="M 20 25 Q 18 28 22 30" fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: 56, fontWeight: 200, letterSpacing: -1, fontFamily: 'Georgia, serif' }}>6.7<span style={{ fontSize: 28 }}>%</span></div>
            <div style={{ fontSize: 11, letterSpacing: 3, opacity: 0.6, marginTop: 6 }}>conversion · 転換</div>
          </div>
        </div>
      </div>

      {/* Three vertical haiku-cards */}
      <div style={{ position: 'absolute', bottom: 80, left: 160, right: 80, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 60 }}>
        {[
          { jp: '粘土民', en: 'ClipMind', v: '1.84M', note: 'events flowed like water today' },
          { jp: '郵便', en: 'Bulk Mailer', v: '412k', note: 'steady, as it has been all week' },
          { jp: '抽出', en: 'Email Extr.', v: '184k', note: 'fewer. the quiet apps speak too.' },
        ].map(c => (
          <div key={c.en} style={{ borderLeft: `0.5px solid ${ink}55`, paddingLeft: 20 }}>
            <div style={{ fontSize: 22, fontWeight: 400, letterSpacing: 2 }}>{c.jp}</div>
            <div style={{ fontSize: 11, letterSpacing: 3, opacity: 0.6, marginTop: 2 }}>{c.en.toUpperCase()}</div>
            <div style={{ fontSize: 38, fontWeight: 200, letterSpacing: -1, marginTop: 12, fontFamily: 'Georgia, serif' }}>{c.v}</div>
            <div style={{ fontSize: 12, fontStyle: 'italic', opacity: 0.6, marginTop: 10, lineHeight: 1.6 }}>{c.note}</div>
          </div>
        ))}
      </div>

      {/* AI as a single quiet note */}
      <div style={{ position: 'absolute', top: 60, right: 60, fontSize: 11, letterSpacing: 2, opacity: 0.6, textAlign: 'right' }}>
        <div style={{ width: 4, height: 4, borderRadius: '50%', background: red, display: 'inline-block', marginRight: 6 }} />
        analyst listening
      </div>

      {/* Red hanko/seal bottom-left */}
      <div style={{ position: 'absolute', bottom: 30, left: 60, width: 44, height: 44, border: `2px solid ${red}`, color: red, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700, letterSpacing: 1, transform: 'rotate(-4deg)', opacity: 0.85 }}>
        AI
      </div>
    </div>
  );
}

// ============= 7. GLASS / SPATIAL (visionOS-ish) =============
function StyleGlass() {
  return (
    <div style={{ width: 1200, height: 760, position: 'relative', overflow: 'hidden', fontFamily: '-apple-system, "SF Pro Display", Inter, sans-serif' }}>
      {/* soft gradient bg + floating orbs */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #1a2a4d 0%, #4b2a6a 50%, #2a4d5a 100%)' }} />
      <div style={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', top: -80, right: -80, background: 'radial-gradient(circle, #ff6b9d55, transparent 70%)', filter: 'blur(40px)' }} />
      <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', bottom: -120, left: -120, background: 'radial-gradient(circle, #4ac4ff55, transparent 70%)', filter: 'blur(50px)' }} />
      <div style={{ position: 'absolute', width: 280, height: 280, borderRadius: '50%', top: 200, left: 480, background: 'radial-gradient(circle, #ffc64a44, transparent 70%)', filter: 'blur(40px)' }} />

      {/* Floating panels */}
      <div style={{ position: 'absolute', inset: 0, padding: 32, color: '#fff' }}>
        {/* Top bar */}
        <div style={glassChrome({ padding: '10px 18px', display: 'inline-flex', gap: 14, alignItems: 'center', fontSize: 13, letterSpacing: 0.3 })}>
          <span style={{ fontWeight: 600 }}>Flowly</span>
          <span style={{ opacity: 0.6 }}>·</span>
          <span>Overview</span>
          <span style={{ marginLeft: 20, opacity: 0.6 }}>18:42</span>
        </div>

        {/* Hero floating card */}
        <div style={{ ...glassPanel({ top: 70, left: 32, width: 480, height: 280, padding: 28 }) }}>
          <div style={{ fontSize: 12, opacity: 0.7, letterSpacing: 0.5 }}>Daily actives</div>
          <div style={{ fontSize: 88, fontWeight: 200, letterSpacing: -3, lineHeight: 1, marginTop: 6 }}>12,847</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 4 }}>
            <span style={{ background: 'rgba(74,230,140,0.25)', border: '0.5px solid rgba(74,230,140,0.5)', padding: '3px 10px', borderRadius: 999, fontSize: 11, fontWeight: 600 }}>↑ 8.2%</span>
            <span style={{ fontSize: 12, opacity: 0.6 }}>vs previous 14 days</span>
          </div>
          {/* mini sparkline */}
          <svg width="100%" height="60" viewBox="0 0 400 60" style={{ marginTop: 20 }}>
            <defs>
              <linearGradient id="glass-spark" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.5"/>
                <stop offset="100%" stopColor="#fff" stopOpacity="0"/>
              </linearGradient>
            </defs>
            <path d="M 0 50 L 30 45 L 60 42 L 90 40 L 120 35 L 150 32 L 180 28 L 210 26 L 240 20 L 270 18 L 300 16 L 330 12 L 360 10 L 400 6 L 400 60 L 0 60 Z" fill="url(#glass-spark)" />
            <path d="M 0 50 L 30 45 L 60 42 L 90 40 L 120 35 L 150 32 L 180 28 L 210 26 L 240 20 L 270 18 L 300 16 L 330 12 L 360 10 L 400 6" fill="none" stroke="#fff" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Small stat cards */}
        <div style={{ ...glassPanel({ top: 70, right: 32, width: 220, height: 130, padding: 18 }) }}>
          <div style={{ fontSize: 11, opacity: 0.7 }}>Events · 24h</div>
          <div style={{ fontSize: 40, fontWeight: 300, letterSpacing: -1, marginTop: 4 }}>2.4M</div>
          <div style={{ fontSize: 11, opacity: 0.6 }}>across 3 apps</div>
        </div>
        <div style={{ ...glassPanel({ top: 220, right: 32, width: 220, height: 130, padding: 18 }) }}>
          <div style={{ fontSize: 11, opacity: 0.7 }}>Conversion</div>
          <div style={{ fontSize: 40, fontWeight: 300, letterSpacing: -1, marginTop: 4 }}>6.7%</div>
          <div style={{ fontSize: 11, opacity: 0.6, color: '#ffb84a' }}>↓ watch</div>
        </div>

        {/* Middle — app circles */}
        <div style={{ ...glassPanel({ top: 370, left: 32, width: 480, height: 170, padding: 20 }) }}>
          <div style={{ fontSize: 12, opacity: 0.7 }}>Apps</div>
          <div style={{ display: 'flex', gap: 28, marginTop: 14, justifyContent: 'space-around' }}>
            {[{ n: 'ClipMind', v: '1.84M', pct: 75, c: '#ff6b9d' }, { n: 'Bulk Mailer', v: '412k', pct: 45, c: '#4ac4ff' }, { n: 'Email Extr.', v: '184k', pct: 25, c: '#ffc64a' }].map(a => (
              <div key={a.n} style={{ textAlign: 'center' }}>
                <svg width="88" height="88" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="6" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke={a.c} strokeWidth="6" strokeLinecap="round"
                    strokeDasharray={`${a.pct * 2.64} 264`} transform="rotate(-90 50 50)" />
                </svg>
                <div style={{ fontSize: 13, fontWeight: 500, marginTop: 4 }}>{a.n}</div>
                <div style={{ fontSize: 11, opacity: 0.6 }}>{a.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* AI bubble — big floating glass card bottom right */}
        <div style={{ ...glassPanel({ top: 370, right: 32, width: 460, height: 260, padding: 22 }) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'linear-gradient(135deg, #ff6b9d, #ffc64a)' }} />
            <span style={{ fontSize: 12, opacity: 0.8, fontWeight: 500 }}>AI analyst</span>
            <span style={{ fontSize: 11, opacity: 0.5, marginLeft: 'auto' }}>18:42</span>
          </div>
          <div style={{ fontSize: 16, lineHeight: 1.5, marginTop: 14, letterSpacing: 0.1 }}>
            iPhone converts at <b>8.4%</b>, iPad at <b>3.6%</b>. Filter sessions over 90 seconds and the gap narrows to 1.3× — the issue is intent, not device.
          </div>
          <div style={{ marginTop: 18, padding: 10, background: 'rgba(255,255,255,0.1)', border: '0.5px solid rgba(255,255,255,0.15)', borderRadius: 12, fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ opacity: 0.5 }}>›</span>
            <span style={{ opacity: 0.5 }}>ask me anything about your data…</span>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            {['why the monday drop?', 'retention by source', 'show me churn risk'].map(s => (
              <span key={s} style={{ padding: '5px 10px', background: 'rgba(255,255,255,0.12)', border: '0.5px solid rgba(255,255,255,0.15)', borderRadius: 999, fontSize: 11 }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function glassChrome(extra = {}) {
  return {
    background: 'rgba(255,255,255,0.12)',
    backdropFilter: 'blur(24px) saturate(1.4)',
    WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
    border: '0.5px solid rgba(255,255,255,0.25)',
    borderRadius: 16,
    boxShadow: '0 10px 30px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.2)',
    ...extra,
  };
}
function glassPanel({ top, left, right, bottom, width, height, padding }) {
  return {
    position: 'absolute', top, left, right, bottom, width, height, padding,
    background: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(30px) saturate(1.5)',
    WebkitBackdropFilter: 'blur(30px) saturate(1.5)',
    border: '0.5px solid rgba(255,255,255,0.22)',
    borderRadius: 24,
    boxShadow: '0 20px 50px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.25)',
    color: '#fff',
    overflow: 'hidden',
  };
}

// ============= 8. DATA-ART / EDITORIAL GRAPHICS =============
function StyleDataArt() {
  const bg = '#fafaf7', ink = '#1a1a1a', red = '#d22', blue = '#2a5fe8', yellow = '#f4c400';
  return (
    <div style={{ width: 1200, height: 760, background: bg, color: ink, fontFamily: '"Publico", "Georgia", serif', padding: 40, position: 'relative', overflow: 'hidden' }}>
      <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.5 }}>a visual essay · flowly · 23 april 2026</div>
      <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.05, marginTop: 8, maxWidth: 760 }}>
        Where the 12,847 went, how long they stayed, and what the 218 who paid had in common.
      </div>
      <div style={{ fontSize: 13, fontStyle: 'italic', marginTop: 10, maxWidth: 600, opacity: 0.7 }}>
        By the AI analyst · data from ClipMind, Bulk Mailer, Email Extractor · 14 days ending April 23
      </div>

      {/* Custom unit-dot chart — 218 subscribers out of 3,214 paywall views */}
      <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 36 }}>
        <div>
          <div style={{ fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.6, marginBottom: 6 }}>Fig 1 — Each square is a paywall view</div>
          <div style={{ fontSize: 11, opacity: 0.7, marginBottom: 10 }}>Red squares are the 218 who subscribed. Everyone else scrolled past.</div>
          <svg width="100%" height="260" viewBox="0 0 640 260">
            {Array.from({length: 3214}).map((_,i) => {
              const cols = 80;
              const x = (i % cols) * 8;
              const y = Math.floor(i / cols) * 8;
              const isRed = i % 14 === 3; // ~6.7%
              return <rect key={i} x={x} y={y} width="6" height="6" fill={isRed ? red : ink} opacity={isRed ? 1 : 0.22} />
            })}
          </svg>
          <div style={{ display: 'flex', gap: 20, marginTop: 10, fontSize: 12 }}>
            <span><span style={{ display: 'inline-block', width: 10, height: 10, background: red, marginRight: 6 }}/>subscribed (218)</span>
            <span><span style={{ display: 'inline-block', width: 10, height: 10, background: ink, opacity: 0.22, marginRight: 6 }}/>did not (2,996)</span>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.6, marginBottom: 6 }}>Fig 2 — Device matters. Sort of.</div>
          <div style={{ fontSize: 11, opacity: 0.7, marginBottom: 14 }}>Conversion by device, then by session length.</div>
          <svg width="100%" height="220" viewBox="0 0 300 220">
            {/* Two slope lines */}
            <text x="0" y="14" fontSize="11" fill={ink} fontFamily="Georgia">iPhone</text>
            <text x="260" y="14" fontSize="11" fill={ink} fontFamily="Georgia" textAnchor="end">iPad</text>
            <line x1="30" y1="40" x2="30" y2="200" stroke={ink} strokeOpacity="0.3" strokeWidth="0.5" />
            <line x1="270" y1="40" x2="270" y2="200" stroke={ink} strokeOpacity="0.3" strokeWidth="0.5" />
            {/* Overall */}
            <line x1="30" y1="60" x2="270" y2="150" stroke={red} strokeWidth="2" />
            <circle cx="30" cy="60" r="4" fill={red}/><circle cx="270" cy="150" r="4" fill={red}/>
            <text x="36" y="58" fontSize="10" fill={red} fontFamily="Georgia">8.4%</text>
            <text x="264" y="148" fontSize="10" fill={red} fontFamily="Georgia" textAnchor="end">3.6%</text>
            {/* 90s+ */}
            <line x1="30" y1="80" x2="270" y2="100" stroke={blue} strokeWidth="2" strokeDasharray="4 3" />
            <circle cx="30" cy="80" r="4" fill={blue}/><circle cx="270" cy="100" r="4" fill={blue}/>
            <text x="36" y="96" fontSize="10" fill={blue} fontFamily="Georgia">10.1% · 90s+</text>
            <text x="264" y="116" fontSize="10" fill={blue} fontFamily="Georgia" textAnchor="end">7.8%</text>
            <text x="150" y="212" textAnchor="middle" fontSize="10" fill={ink} opacity="0.6" fontFamily="Georgia" fontStyle="italic">filter for intent, and the gap shrinks</text>
          </svg>
        </div>
      </div>

      {/* Bottom row — stacked horizon chart of events per hour */}
      <div style={{ marginTop: 20 }}>
        <div style={{ fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.6, marginBottom: 4 }}>Fig 3 — Events per hour · 14 days · each row is a day</div>
        <svg width="100%" height="140" viewBox="0 0 1120 140" preserveAspectRatio="none">
          {Array.from({length: 14}).map((_,d) => {
            const y = d * 10;
            const pts = Array.from({length: 48}).map((_,h) => {
              const hour = h * 0.5;
              // daily curve with a monday dip on d%7===0
              const base = 30 + Math.sin(hour/24*Math.PI*2 - 1) * 20 + Math.sin(hour/12*Math.PI*2) * 8;
              const mondayDip = d % 7 === 0 && hour > 8 && hour < 16 ? -10 : 0;
              const v = Math.max(2, base + mondayDip + (Math.sin(h*1.3 + d)*3));
              return `${h*24},${y + 10 - v/4}`;
            }).join(' ');
            return (
              <g key={d}>
                <polygon points={`0,${y+10} ${pts} 1120,${y+10}`} fill={d % 7 === 0 ? red : ink} fillOpacity={d % 7 === 0 ? 0.5 : 0.32} />
                <text x="-4" y={y+9} textAnchor="end" fontSize="8" fill={ink} opacity="0.5" fontFamily="Georgia">d{d+1}</text>
              </g>
            );
          })}
        </svg>
        <div style={{ fontSize: 11, fontStyle: 'italic', opacity: 0.7, marginTop: 4 }}>The red rows are Mondays. Notice the lunchtime dip that isn't there on other days — that's the ASO-spike cohort bouncing before they activate.</div>
      </div>
    </div>
  );
}

Object.assign(window, { StyleMemphis, StyleZen, StyleGlass, StyleDataArt });
