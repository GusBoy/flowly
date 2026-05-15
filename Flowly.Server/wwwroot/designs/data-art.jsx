// Flowly in Data-art / editorial-graphics style — full screen set
// Like NYT Upshot, The Pudding, FiveThirtyEight. Each chart tells a specific story.
// Palette: cream bg, ink black, red accent for the protagonist data, blue for comparisons

const DA = {
  bg: '#fafaf6',
  ink: '#1a1a1a',
  red: '#d22',
  blue: '#2a5fe8',
  yellow: '#f4c400',
  green: '#138a4e',
  ghost: '#d8d4c8',
  paper: '#fff',
};

function DAShell({ active, children }) {
  const tabs = ['overview','funnel','retention','live','ask'];
  return (
    <div style={{ width: 1200, height: 760, background: DA.bg, color: DA.ink, fontFamily: '"Tiempos Text", "Charter", "Georgia", serif', position: 'relative', overflow: 'hidden' }}>
      <div style={{ padding: '14px 40px', borderBottom: `1px solid ${DA.ink}`, display: 'flex', alignItems: 'baseline', gap: 22, fontFamily: '"Helvetica Neue", Arial, sans-serif' }}>
        <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}>Flowly</span>
        <span style={{ flex: 1, display: 'flex', gap: 20 }}>
          {tabs.map(t => (
            <span key={t} style={{ fontSize: 12, letterSpacing: 1, textTransform: 'uppercase', borderBottom: t === active ? `2px solid ${DA.red}` : 'none', paddingBottom: 4, fontWeight: t === active ? 600 : 400, color: t === active ? DA.ink : DA.ink + '99' }}>{t}</span>
          ))}
        </span>
        <span style={{ fontSize: 11, letterSpacing: 1, opacity: 0.6 }}>MAY 15 2026 · 18:42</span>
      </div>
      {children}
    </div>
  );
}

function DAByline({ kicker, headline, dek, byline }) {
  return (
    <div>
      <div style={{ fontFamily: '"Helvetica Neue", Arial, sans-serif', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: DA.red, fontWeight: 600 }}>{kicker}</div>
      <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: -1, lineHeight: 1.05, marginTop: 6, fontFamily: '"Tiempos Headline", "Charter", Georgia, serif' }}>{headline}</div>
      {dek && <div style={{ fontSize: 15, fontStyle: 'italic', opacity: 0.75, marginTop: 8, maxWidth: 720, lineHeight: 1.45 }}>{dek}</div>}
      {byline && <div style={{ fontFamily: '"Helvetica Neue", Arial, sans-serif', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', opacity: 0.55, marginTop: 10 }}>{byline}</div>}
    </div>
  );
}

function DAFigLabel({ n, title, hint }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontFamily: '"Helvetica Neue", Arial, sans-serif', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700 }}>FIG {n} — {title}</div>
      {hint && <div style={{ fontSize: 12, opacity: 0.7, fontStyle: 'italic', marginTop: 2 }}>{hint}</div>}
    </div>
  );
}

// ============== OVERVIEW ==============
function DAOverview() {
  return (
    <DAShell active="overview">
      <div style={{ padding: '24px 40px' }}>
        <DAByline
          kicker="A VISUAL ESSAY · 14 DAYS"
          headline="Where the 12,847 went, how long they stayed, and what the 218 who paid had in common."
          dek="A short report on the past fortnight across ClipMind, Bulk Mailer and Email Extractor. Each chart tells one small thing — they add up to something larger."
          byline="The AI Analyst · Filed 18:42 · 2.4M events analyzed"
        />

        <div style={{ marginTop: 22, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 36 }}>
          {/* Unit dot — 3,214 paywall views */}
          <div>
            <DAFigLabel n="1" title="Each square is one paywall view" hint="Red squares are the 218 who subscribed. Everyone else scrolled past." />
            <svg width="100%" height="240" viewBox="0 0 640 240">
              {Array.from({length: 3214}).map((_,i) => {
                const cols = 80;
                const x = (i % cols) * 8;
                const y = Math.floor(i / cols) * 8;
                const isRed = i % 14 === 3;
                return <rect key={i} x={x} y={y} width="6" height="6" fill={isRed ? DA.red : DA.ink} opacity={isRed ? 1 : 0.18} />;
              })}
            </svg>
            <div style={{ display: 'flex', gap: 20, marginTop: 8, fontFamily: '"Helvetica Neue", Arial, sans-serif', fontSize: 12 }}>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, background: DA.red, marginRight: 6, verticalAlign: 'middle' }}/>subscribed (218)</span>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, background: DA.ink, opacity: 0.18, marginRight: 6, verticalAlign: 'middle' }}/>did not (2,996)</span>
              <span style={{ opacity: 0.6, marginLeft: 'auto' }}>· 6.7% conversion</span>
            </div>
          </div>

          {/* Slope chart — device intent */}
          <div>
            <DAFigLabel n="2" title="Device matters. Sort of." hint="Conversion rate on the paywall, with and without filtering for 90s+ sessions." />
            <svg width="100%" height="240" viewBox="0 0 300 240">
              <text x="2" y="14" fontSize="11" fill={DA.ink} fontFamily="Helvetica" fontWeight="600">iPhone</text>
              <text x="298" y="14" fontSize="11" fill={DA.ink} fontFamily="Helvetica" fontWeight="600" textAnchor="end">iPad</text>
              <line x1="30" y1="30" x2="30" y2="220" stroke={DA.ink} strokeOpacity="0.3" strokeWidth="0.5" />
              <line x1="270" y1="30" x2="270" y2="220" stroke={DA.ink} strokeOpacity="0.3" strokeWidth="0.5" />
              {/* Overall */}
              <line x1="30" y1="60" x2="270" y2="160" stroke={DA.red} strokeWidth="2" />
              <circle cx="30" cy="60" r="4" fill={DA.red}/><circle cx="270" cy="160" r="4" fill={DA.red}/>
              <text x="38" y="58" fontSize="11" fill={DA.red} fontWeight="700">8.4% overall</text>
              <text x="262" y="158" fontSize="11" fill={DA.red} fontWeight="700" textAnchor="end">3.6%</text>
              {/* 90s+ */}
              <line x1="30" y1="90" x2="270" y2="115" stroke={DA.blue} strokeWidth="2" strokeDasharray="4 3" />
              <circle cx="30" cy="90" r="4" fill={DA.blue}/><circle cx="270" cy="115" r="4" fill={DA.blue}/>
              <text x="38" y="106" fontSize="11" fill={DA.blue} fontWeight="700">10.1% · sessions 90s+</text>
              <text x="262" y="130" fontSize="11" fill={DA.blue} fontWeight="700" textAnchor="end">7.8%</text>
              <text x="150" y="232" textAnchor="middle" fontSize="11" fill={DA.ink} opacity="0.55" fontFamily="Charter" fontStyle="italic">filter for intent, and the gap shrinks to 1.3×</text>
            </svg>
          </div>
        </div>

        {/* Horizon chart — events per hour, 14 days */}
        <div style={{ marginTop: 26 }}>
          <DAFigLabel n="3" title="Events per hour, fourteen days" hint="Each row is a day. The red rows are Mondays — notice the lunchtime dip that isn't there on other days." />
          <svg width="100%" height="140" viewBox="0 0 1120 140" preserveAspectRatio="none">
            {Array.from({length: 14}).map((_,d) => {
              const y = d * 10;
              const pts = Array.from({length: 48}).map((_,h) => {
                const hour = h * 0.5;
                const base = 30 + Math.sin(hour/24*Math.PI*2 - 1) * 20 + Math.sin(hour/12*Math.PI*2) * 8;
                const mondayDip = d % 7 === 0 && hour > 8 && hour < 16 ? -10 : 0;
                const v = Math.max(2, base + mondayDip + (Math.sin(h*1.3 + d)*3));
                return `${h*23.3},${y + 10 - v/4}`;
              }).join(' ');
              return (
                <g key={d}>
                  <polygon points={`0,${y+10} ${pts} 1120,${y+10}`} fill={d % 7 === 0 ? DA.red : DA.ink} fillOpacity={d % 7 === 0 ? 0.5 : 0.32} />
                  <text x="-6" y={y+9} textAnchor="end" fontSize="8" fill={DA.ink} opacity="0.5" fontFamily="Helvetica">d{d+1}</text>
                </g>
              );
            })}
            {/* x-axis labels */}
            {[0,6,12,18,24].map(h => (
              <text key={h} x={h*46.6} y="138" fontSize="9" fill={DA.ink} opacity="0.5" fontFamily="Helvetica">{h}:00</text>
            ))}
          </svg>
        </div>
      </div>
    </DAShell>
  );
}

// ============== FUNNEL ==============
function DAFunnel() {
  const steps = [
    { label: 'Install',        v: 12847, pct: 100 },
    { label: 'Account created', v: 9505, pct: 74 },
    { label: 'First video',     v: 6167, pct: 48 },
    { label: 'First export',    v: 4111, pct: 32 },
    { label: 'Subscribed',      v: 2312, pct: 18 },
  ];
  return (
    <DAShell active="funnel">
      <div style={{ padding: '24px 40px' }}>
        <DAByline
          kicker="ONBOARDING · A POSTMORTEM"
          headline="Most people quit at the first export. A 164-user bug explains a third of it."
          dek="Of the 12,847 who installed ClipMind in the last fortnight, only 2,312 ever paid. Here's where they fell off, and what the AI thinks is fixable."
          byline="Cohort: April 9 → April 23 · ClipMind only"
        />

        {/* The funnel as a slope from 12,847 to 2,312 — each step a vertical drop with labels */}
        <div style={{ marginTop: 28 }}>
          <DAFigLabel n="1" title="The cliff is between step 3 and 4" hint="Width is proportional to users at each step." />
          <svg width="100%" height="220" viewBox="0 0 1120 220">
            <defs>
              <linearGradient id="da-funnel-fill" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor={DA.ink} stopOpacity="0.5"/>
                <stop offset="60%" stopColor={DA.red} stopOpacity="0.6"/>
                <stop offset="100%" stopColor={DA.red} stopOpacity="0.8"/>
              </linearGradient>
            </defs>
            {(() => {
              const points = steps.map((s, i) => {
                const x = (i / (steps.length - 1)) * 1100 + 10;
                const h = (s.pct / 100) * 180;
                return { x, top: 20 + (180 - h)/2, bot: 20 + (180 - h)/2 + h, s, i };
              });
              return (
                <g>
                  <path d={`
                    M ${points[0].x} ${points[0].top}
                    ${points.slice(1).map(p => `L ${p.x} ${p.top}`).join(' ')}
                    L ${points[points.length-1].x} ${points[points.length-1].bot}
                    ${points.slice(0, -1).reverse().map(p => `L ${p.x} ${p.bot}`).join(' ')}
                    Z
                  `} fill="url(#da-funnel-fill)"/>
                  {points.map((p, i) => (
                    <g key={i}>
                      <line x1={p.x} y1={p.top - 6} x2={p.x} y2={p.bot + 6} stroke={DA.ink} strokeWidth="0.6" />
                      <text x={p.x} y={p.top - 12} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Helvetica" fill={DA.ink}>{p.s.v.toLocaleString()}</text>
                      <text x={p.x} y={p.bot + 18} textAnchor="middle" fontSize="11" fontFamily="Helvetica" fill={DA.ink} opacity="0.7">{p.s.label}</text>
                      <text x={p.x} y={p.bot + 32} textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="Helvetica" fill={i === 3 ? DA.red : DA.ink}>{p.s.pct}%</text>
                    </g>
                  ))}
                  {/* annotation for cliff */}
                  <line x1="685" y1="40" x2="685" y2="80" stroke={DA.red} strokeWidth="1" strokeDasharray="3 3" />
                  <text x="685" y="32" textAnchor="middle" fontSize="11" fontFamily="Charter" fontStyle="italic" fill={DA.red}>↓ the cliff: −33% here</text>
                </g>
              );
            })()}
          </svg>
        </div>

        {/* Two columns: the bug story + recovery model */}
        <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 36 }}>
          <div>
            <DAFigLabel n="2" title="What 164 of those 2,056 had in common" hint="Stacked breakdown of failed first-exports by error cause." />
            <svg width="100%" height="80" viewBox="0 0 600 80">
              {[
                { label: 'codec-missing (macOS 14.3)', w: 285, c: DA.red, n: 164 },
                { label: 'disk full', w: 95, c: DA.ink, n: 55, op: 0.7 },
                { label: 'network', w: 78, c: DA.ink, n: 45, op: 0.55 },
                { label: 'cancel', w: 66, c: DA.ink, n: 38, op: 0.4 },
                { label: 'other', w: 76, c: DA.ink, n: 44, op: 0.25 },
              ].reduce((acc, b, i) => {
                const x = acc.x;
                acc.x += b.w;
                acc.items.push(
                  <g key={i}>
                    <rect x={x} y="20" width={b.w-2} height="36" fill={b.c} opacity={b.op || 1} />
                    <text x={x + 4} y="14" fontSize="10" fontFamily="Helvetica" fill={b.c} opacity={b.op || 1} fontWeight="600">{b.n}</text>
                    <text x={x + 4} y="72" fontSize="10" fontFamily="Helvetica" fill={DA.ink} opacity="0.7">{b.label}</text>
                  </g>
                );
                return acc;
              }, { x: 0, items: [] }).items}
            </svg>
            <p style={{ fontSize: 14, lineHeight: 1.6, marginTop: 16, maxWidth: 540 }}>
              The single biggest cause of failed exports — by a wide margin — is a missing video codec on macOS 14.3.
              It accounts for <b style={{ background: DA.yellow, padding: '0 3px' }}>8% of all first-export attempts</b> in
              the cohort. AI traces it to a bundled dependency that didn't ship with the 3.2.1 release. A hotfix is
              modelled to recover roughly <b style={{ color: DA.red }}>+3pp of overall conversion</b>.
            </p>
          </div>
          <div>
            <DAFigLabel n="3" title="Recovery scenarios" hint="Projected conversion after fixing the bug and rolling out fixes." />
            <svg width="100%" height="200" viewBox="0 0 400 200">
              {/* baseline */}
              <line x1="40" y1="160" x2="400" y2="160" stroke={DA.ink} strokeOpacity="0.3" strokeWidth="0.5" />
              {/* axis */}
              {[18,20,22,24].map((v,i) => (
                <g key={v}>
                  <text x="32" y={160 - i*35 + 4} textAnchor="end" fontSize="10" fill={DA.ink} opacity="0.5" fontFamily="Helvetica">{v}%</text>
                  <line x1="40" y1={160 - i*35} x2="400" y2={160 - i*35} stroke={DA.ink} strokeOpacity="0.08" />
                </g>
              ))}
              {/* current */}
              <line x1="40" y1="160" x2="400" y2="160" stroke={DA.ink} strokeWidth="2.5" />
              <text x="380" y="156" fontSize="11" textAnchor="end" fill={DA.ink} fontWeight="700">today · 18%</text>
              {/* codec fix */}
              <path d="M 40 160 L 120 160 L 130 76 L 400 70" fill="none" stroke={DA.red} strokeWidth="2.5" />
              <text x="380" y="66" fontSize="11" textAnchor="end" fill={DA.red} fontWeight="700">+codec fix · 21%</text>
              {/* + reminder */}
              <path d="M 40 160 L 200 160 L 210 40 L 400 35" fill="none" stroke={DA.blue} strokeWidth="2.5" strokeDasharray="4 3" />
              <text x="380" y="30" fontSize="11" textAnchor="end" fill={DA.blue} fontWeight="700">+ retry prompt · 23%</text>
            </svg>
            <p style={{ fontSize: 13, lineHeight: 1.55, marginTop: 10, fontStyle: 'italic', opacity: 0.75 }}>
              Projections assume the next fortnight matches the last. The retry-prompt model is more uncertain.
            </p>
          </div>
        </div>
      </div>
    </DAShell>
  );
}

// ============== RETENTION ==============
function DARetention() {
  return (
    <DAShell active="retention">
      <div style={{ padding: '24px 40px' }}>
        <DAByline
          kicker="RETENTION · COHORT REPORT"
          headline="They come back on Day 1. They forget by Day 30."
          dek="Eight weeks of cohorts, traced from install through ninety days. The shape repeats. The acquisition-source split tells a more useful story than the average."
          byline="ClipMind · install cohorts: weeks 11→18, 2026"
        />

        <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 36 }}>
          <div>
            <DAFigLabel n="1" title="Each line is one weekly cohort" hint="Brighter = more recent. They collapse to the same shape." />
            <svg width="100%" height="280" viewBox="0 0 640 280">
              {/* axes */}
              {[0,25,50,75,100].map((v,i) => (
                <g key={v}>
                  <text x="32" y={240 - i*55 + 4} textAnchor="end" fontSize="10" fill={DA.ink} opacity="0.5" fontFamily="Helvetica">{v}%</text>
                  <line x1="40" y1={240 - i*55} x2="630" y2={240 - i*55} stroke={DA.ink} strokeOpacity="0.08" />
                </g>
              ))}
              {[0, 1, 3, 7, 14, 30, 60, 90].map((d, i) => (
                <text key={d} x={40 + i * 84} y="260" textAnchor="middle" fontSize="10" fill={DA.ink} opacity="0.5" fontFamily="Helvetica">D{d}</text>
              ))}
              {/* 8 cohort lines */}
              {Array.from({length: 8}).map((_,k) => {
                const pts = [100, 64+k*1.4, 48+k*1.6, 32+k*1.8, 22+k*2, 14+k*2.2, 8+k*2, 4+k*1.8];
                const path = pts.map((v,i) => `${i===0?'M':'L'} ${40 + i*84} ${240 - v*2.2}`).join(' ');
                return <path key={k} d={path} stroke={DA.ink} strokeOpacity={0.15 + k*0.1} strokeWidth={k===7 ? 2.5 : 1.4} fill="none" />;
              })}
              {/* highlight latest */}
              <text x="618" y="60" textAnchor="end" fontSize="11" fontWeight="700" fill={DA.ink} fontFamily="Helvetica">week 18 (this one)</text>
            </svg>
          </div>

          {/* Source split */}
          <div>
            <DAFigLabel n="2" title="The split that matters" hint="D30 retention by acquisition source. Organic is twice ASO." />
            <svg width="100%" height="280" viewBox="0 0 400 280">
              {/* horizontal bar chart */}
              {[
                { l: 'Organic referral', v: 22, c: DA.green, n: '4,212 users' },
                { l: 'Word of mouth',    v: 19, c: DA.green, n: '1,840 users', op: 0.7 },
                { l: 'Search',           v: 14, c: DA.ink,   n: '3,108 users', op: 0.6 },
                { l: 'Paid (Google)',    v: 11, c: DA.ink,   n: '1,402 users', op: 0.45 },
                { l: 'ASO-feature spike',v: 6,  c: DA.red,   n: '2,285 users' },
              ].map((b, i) => (
                <g key={b.l}>
                  <text x="0" y={20 + i*52} fontSize="12" fill={DA.ink} fontWeight="600" fontFamily="Helvetica">{b.l}</text>
                  <text x="0" y={36 + i*52} fontSize="10" fill={DA.ink} opacity="0.55" fontFamily="Helvetica">{b.n}</text>
                  <rect x="160" y={12 + i*52} width={b.v * 9} height="24" fill={b.c} opacity={b.op || 1} />
                  <text x={170 + b.v*9} y={28 + i*52} fontSize="13" fontWeight="700" fill={DA.ink} fontFamily="Helvetica">{b.v}%</text>
                </g>
              ))}
            </svg>
            <p style={{ fontSize: 13, lineHeight: 1.55, marginTop: 10, fontStyle: 'italic', opacity: 0.75 }}>
              The April ASO spike accounts for 18% of installs and only 6% of D30 actives. Filtering it out lifts the overall D30 from 11% to 14%.
            </p>
          </div>
        </div>

        {/* Heatmap as cohort triangle */}
        <div style={{ marginTop: 22 }}>
          <DAFigLabel n="3" title="The triangle, full" hint="Standard cohort heatmap. The pattern is clearer in fig 1, but this is the raw view." />
          <div style={{ display: 'grid', gridTemplateColumns: '70px repeat(8, 1fr)', gap: 2, fontFamily: 'Helvetica', fontSize: 10 }}>
            <div />
            {['D0','D1','D3','D7','D14','D30','D60','D90'].map(h => <div key={h} style={{ textAlign: 'center', opacity: 0.6, padding: '4px 0' }}>{h}</div>)}
            {Array.from({length: 8}).map((_,r) => (
              <React.Fragment key={r}>
                <div style={{ opacity: 0.6, padding: '4px 4px', textAlign: 'right' }}>w{11+r}</div>
                {Array.from({length: 8}).map((_,c) => {
                  if (c > 7 - r && r > 3) return <div key={c} />;
                  const vals = [100, 64, 48, 32, 22, 14, 8, 4];
                  const v = Math.max(2, vals[c] - r * 1.4 + (Math.sin(r*c)*3));
                  return (
                    <div key={c} style={{ background: DA.red, opacity: Math.max(0.06, v / 100 * 0.95), color: v > 35 ? '#fff' : DA.ink, textAlign: 'center', padding: '6px 0', fontWeight: 600 }}>
                      {Math.round(v)}%
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </DAShell>
  );
}

// ============== ASK / AI ==============
function DAAsk() {
  return (
    <DAShell active="ask">
      <div style={{ padding: '24px 40px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 36, height: 'calc(100% - 50px)' }}>
        {/* main column — Q&A as an interview */}
        <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <DAByline
            kicker="THE CONVERSATION"
            headline="What happened to Monday, by the numbers."
            dek="A conversation with the AI analyst, lightly edited."
            byline="Interviewer: Gus · Subject: AI · Filed 18:42"
          />

          <div style={{ marginTop: 18, fontSize: 15, lineHeight: 1.7, fontFamily: '"Tiempos Text", Charter, Georgia, serif', overflow: 'hidden', flex: 1 }}>
            <p><b style={{ fontFamily: 'Helvetica', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>GUS</b><br/>Why did Monday's onboarding fall off a cliff?</p>
            <p>
              <b style={{ fontFamily: 'Helvetica', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>AI</b><br/>
              On Monday, <b>onboarding_complete</b> dropped to <b style={{ color: DA.red }}>52%</b>. The four-week baseline on weekdays is 69%. That seventeen-point gap traces to two things: an App Store feature that drove a 340% spike in installs of users who didn't end up activating, and a first-run prompt that timed out under poor network.
            </p>

            {/* mini embedded chart, editorial-style */}
            <div style={{ background: DA.paper, border: `1px solid ${DA.ink}`, padding: 14, margin: '14px 0' }}>
              <div style={{ fontFamily: 'Helvetica', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.6, marginBottom: 6 }}>EXHIBIT · ONBOARDING COMPLETION, LAST 4 MONDAYS</div>
              <svg width="100%" height="100" viewBox="0 0 500 100">
                {[69,64,58,52].map((v,i) => (
                  <g key={i}>
                    <rect x={i*120 + 40} y={100 - v*1.2} width="60" height={v*1.2} fill={i === 3 ? DA.red : DA.ink} opacity={i === 3 ? 1 : 0.4} />
                    <text x={i*120 + 70} y={100-v*1.2-4} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="Helvetica" fill={DA.ink}>{v}%</text>
                    <text x={i*120 + 70} y={96} textAnchor="middle" fontSize="9" fontFamily="Helvetica" fill={DA.ink} opacity="0.55">{['Apr 6','Apr 13','Apr 20','Apr 27'][i]}</text>
                  </g>
                ))}
              </svg>
            </div>

            <p><b style={{ fontFamily: 'Helvetica', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>GUS</b><br/>Is it worse in any specific country?</p>
            <p>
              <b style={{ fontFamily: 'Helvetica', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>AI</b><br/>
              Yes. India, Brazil and Indonesia account for 71% of the ASO-spike traffic — and only 22% of completions. Filter those three out and Monday looks like any other weekday.
            </p>

            {/* Composer pinned at bottom of column */}
            <div style={{ borderTop: `1px solid ${DA.ink}`, paddingTop: 14, marginTop: 14, display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'Helvetica', fontSize: 14 }}>
              <span style={{ color: DA.red, fontWeight: 700 }}>›</span>
              <span style={{ flex: 1, fontStyle: 'italic', opacity: 0.5 }}>ask anything about 2.4M events…</span>
              <span style={{ fontSize: 11, letterSpacing: 1, opacity: 0.5 }}>⌘↵</span>
            </div>
          </div>
        </div>

        {/* sidebar — context + suggestions + pinned */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: 'Helvetica, Arial, sans-serif' }}>
          <div style={{ borderLeft: `2px solid ${DA.red}`, paddingLeft: 14 }}>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.6 }}>Context</div>
            <div style={{ fontSize: 13, marginTop: 6, lineHeight: 1.5 }}>3 apps · 14-day window<br/>2.4M events · 12,847 users</div>
          </div>

          <div>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.6, marginBottom: 8 }}>Pulled quote</div>
            <div style={{ fontFamily: '"Tiempos Headline", Charter, Georgia, serif', fontSize: 24, fontWeight: 600, lineHeight: 1.2, fontStyle: 'italic', borderTop: `1px solid ${DA.ink}`, borderBottom: `1px solid ${DA.ink}`, padding: '12px 0' }}>
              "Filter those three out and Monday looks like any other weekday."
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.6, marginBottom: 8 }}>Try asking</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13 }}>
              {[
                'compare retention by acquisition source',
                'which event predicts week-2 return?',
                'paywall split by country',
                'biggest revenue leak this week',
              ].map(s => (
                <div key={s} style={{ borderTop: `1px solid ${DA.ink}33`, padding: '8px 0', fontStyle: 'italic' }}>"{s}"</div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1 }} />
          <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.5, borderTop: `1px solid ${DA.ink}`, paddingTop: 10 }}>
            previous threads · 12 saved
          </div>
        </div>
      </div>
    </DAShell>
  );
}

Object.assign(window, { DAOverview, DAFunnel, DARetention, DAAsk });
