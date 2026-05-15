// Flowly in Memphis / 80s aesthetic — full screen set
// Palette: pink #ff4aa3, teal #2ec4c4, yellow #ffd43b, black #1a1a1a, cream #fef6e4

const M = {
  pink: '#ff4aa3',
  teal: '#2ec4c4',
  yellow: '#ffd43b',
  black: '#1a1a1a',
  cream: '#fef6e4',
  lilac: '#c5a3ff',
};

function Confetti({ seed = 0 }) {
  // deterministic background confetti shapes
  return (
    <svg style={{ position: 'absolute', inset: 0, opacity: 0.55, pointerEvents: 'none' }} width="100%" height="100%">
      {Array.from({length: 14}).map((_,i) => {
        const x = ((i*137 + seed*53)%1140) + 20;
        const y = ((i*231 + seed*71)%680) + 20;
        return <circle key={i} cx={x} cy={y} r="3" fill={M.black} />;
      })}
      <path d="M 80 120 q 20 -20 40 0 t 40 0 t 40 0" fill="none" stroke={M.pink} strokeWidth="3"
        transform={`translate(${(seed*50)%400} ${(seed*30)%200})`} />
      <path d="M 800 620 q 20 -15 40 0 t 40 0" fill="none" stroke={M.teal} strokeWidth="3" />
      <polygon points="1100,80 1140,80 1120,50" fill={M.yellow} />
      <polygon points="50,660 90,660 70,690" fill={M.pink} />
      <polyline points="850,40 865,55 880,40 895,55 910,40 925,55" fill="none" stroke={M.black} strokeWidth="2" />
      <rect x="1040" y="560" width="20" height="20" fill={M.teal} transform="rotate(15 1050 570)" />
    </svg>
  );
}

function Tag({ children, bg = M.black, color = M.yellow, rot = 0 }) {
  return (
    <div style={{ display: 'inline-block', background: bg, color, padding: '4px 14px', fontSize: 11, letterSpacing: 3, fontWeight: 700, transform: `rotate(${rot}deg)`, fontFamily: '"Helvetica Neue", Arial, sans-serif' }}>
      {children}
    </div>
  );
}

function MBtn({ children, bg = M.black, color = M.cream, sm }) {
  return (
    <span style={{ display: 'inline-block', background: bg, color, border: `2.5px solid ${M.black}`, padding: sm ? '6px 12px' : '10px 18px', fontSize: sm ? 11 : 13, fontWeight: 700, letterSpacing: 1, boxShadow: `3px 3px 0 ${M.black}`, fontFamily: '"Helvetica Neue", Arial, sans-serif' }}>
      {children}
    </span>
  );
}

function MCard({ children, bg, rot = 0, style = {} }) {
  return (
    <div style={{
      background: bg, border: `3.5px solid ${M.black}`,
      boxShadow: `6px 6px 0 ${M.black}`,
      padding: 18, transform: `rotate(${rot}deg)`,
      position: 'relative', overflow: 'hidden', ...style,
    }}>{children}</div>
  );
}

function MShell({ active, children, seed }) {
  return (
    <div style={{ width: 1200, height: 760, background: M.cream, fontFamily: '"Helvetica Neue", Arial, sans-serif', color: M.black, position: 'relative', overflow: 'hidden' }}>
      <Confetti seed={seed} />
      {/* top nav */}
      <div style={{ position: 'relative', zIndex: 2, padding: '18px 28px', display: 'flex', alignItems: 'center', gap: 16, borderBottom: `3.5px solid ${M.black}`, background: M.cream }}>
        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: -1, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ display: 'inline-block', width: 22, height: 22, background: M.pink, border: `2.5px solid ${M.black}`, transform: 'rotate(12deg)' }}/>
          <span style={{ background: M.yellow, padding: '0 8px', border: `2.5px solid ${M.black}`, boxShadow: `3px 3px 0 ${M.black}` }}>FLOWLY</span>
        </div>
        <div style={{ display: 'flex', gap: 4, marginLeft: 24 }}>
          {['overview','apps','funnels','retention','events','ask'].map(t => (
            <span key={t} style={{
              padding: '6px 12px', fontSize: 12, letterSpacing: 1.5, fontWeight: 700,
              border: `2.5px solid ${M.black}`,
              background: t === active ? M.teal : M.cream,
              color: M.black, textTransform: 'uppercase',
              boxShadow: t === active ? `3px 3px 0 ${M.black}` : 'none',
              transform: t === active ? 'translate(-1px,-1px)' : 'none',
            }}>{t}</span>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2 }}>LAST 14 DAYS</span>
          <MBtn sm bg={M.pink} color={M.cream}>⌘K ASK</MBtn>
          <div style={{ width: 36, height: 36, background: M.lilac, border: `2.5px solid ${M.black}`, borderRadius: '50%', fontSize: 14, fontWeight: 900, display: 'grid', placeItems: 'center', boxShadow: `3px 3px 0 ${M.black}` }}>G</div>
        </div>
      </div>
      {children}
    </div>
  );
}

// ============= OVERVIEW =============
function MemOverview() {
  return (
    <MShell active="overview" seed={1}>
      <div style={{ position: 'relative', zIndex: 2, padding: '22px 28px' }}>
        <Tag bg={M.black} color={M.yellow} rot={-1.5}>FLOWLY · APRIL 23 · THURSDAY</Tag>
        <div style={{ fontSize: 78, fontWeight: 900, lineHeight: 0.9, letterSpacing: -3, marginTop: 10 }}>
          today your apps did{' '}
          <span style={{ background: M.yellow, padding: '0 10px', display: 'inline-block', transform: 'skewX(-6deg)', border: `3.5px solid ${M.black}`, boxShadow: `6px 6px 0 ${M.black}` }}>2.4 MILLION</span>
          {' '}things.
        </div>

        {/* Three big cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18, marginTop: 30 }}>
          {[
            { bg: M.pink, title: 'DAILY ACTIVES', big: '12,847', sub: '↑ 8.2% vs prev fortnight', rot: -1.5, pat: 'dots' },
            { bg: M.teal, title: 'CONVERSION', big: '6.7%', sub: 'paywall → subscribed', rot: 1, pat: 'stripes' },
            { bg: M.yellow, title: 'RETENTION D30', big: '11%', sub: 'march cohort', rot: -0.5, pat: 'grid' },
          ].map(c => (
            <MCard key={c.title} bg={c.bg} rot={c.rot}>
              <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>{c.title}</div>
              <div style={{ fontSize: 68, fontWeight: 900, lineHeight: 1, letterSpacing: -2, marginTop: 8 }}>{c.big}</div>
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{c.sub}</div>
              <svg style={{ position: 'absolute', bottom: -6, right: -6, width: 70, height: 70 }}>
                {c.pat === 'dots' && Array.from({length: 9}).map((_,i) => <circle key={i} cx={(i%3)*22 + 12} cy={Math.floor(i/3)*22 + 12} r="3" fill={M.black}/>)}
                {c.pat === 'stripes' && Array.from({length: 6}).map((_,i) => <line key={i} x1="0" y1={i*12} x2="70" y2={i*12 - 30} stroke={M.black} strokeWidth="2.5"/>)}
                {c.pat === 'grid' && <g stroke={M.black} strokeWidth="2" fill="none"><path d="M 0 0 L 70 0 L 70 70 L 0 70 Z M 23 0 L 23 70 M 46 0 L 46 70 M 0 23 L 70 23 M 0 46 L 70 46"/></g>}
              </svg>
            </MCard>
          ))}
        </div>

        {/* Bottom row: trend + AI speech bubble */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 18, marginTop: 22 }}>
          <MCard bg={M.cream} rot={0.5}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Tag bg={M.teal} color={M.black} rot={-2}>TREND · 14 DAYS</Tag>
              <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.6 }}>daily active users</span>
            </div>
            <svg width="100%" height="150" viewBox="0 0 600 150">
              {/* bars */}
              {[52,56,58,60,54,62,68,66,70,72,68,74,78,82].map((v,i) => (
                <g key={i}>
                  <rect x={i*40 + 16} y={150 - v*1.4} width="28" height={v*1.4} fill={[M.pink,M.teal,M.yellow,M.lilac][i%4]} stroke={M.black} strokeWidth="2.5" />
                </g>
              ))}
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, fontWeight: 700, marginTop: 2, opacity: 0.6 }}>
              <span>APR 10</span><span>APR 16</span><span>APR 23</span>
            </div>
          </MCard>

          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ width: 78, height: 78, background: M.teal, border: `3.5px solid ${M.black}`, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 32, fontWeight: 900, flexShrink: 0, boxShadow: `4px 4px 0 ${M.black}` }}>AI</div>
            <div style={{ flex: 1, background: '#fff', border: `3.5px solid ${M.black}`, padding: '14px 18px', position: 'relative', boxShadow: `4px 4px 0 ${M.black}`, transform: 'rotate(-0.5deg)' }}>
              <div style={{ position: 'absolute', left: -18, top: 24, width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderRight: `18px solid ${M.black}` }} />
              <div style={{ position: 'absolute', left: -14, top: 26, width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderRight: '14px solid #fff' }} />
              <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 700, opacity: 0.5 }}>AI · TODAY'S TAKE</div>
              <div style={{ fontSize: 15, lineHeight: 1.45, fontWeight: 500, marginTop: 6 }}>
                iPhone converts <b style={{ background: M.yellow, padding: '0 4px' }}>2.3×</b> better than iPad — but only on 90s+ sessions. Intent, not device.
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                <MBtn sm bg={M.pink}>→ drill</MBtn>
                <MBtn sm bg={M.cream} color={M.black}>pin</MBtn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MShell>
  );
}

// ============= APPS =============
function MemApps() {
  const apps = [
    { n: 'CLIPMIND', ev: '1.84M', usr: '8,412', delta: '+8.2%', color: M.pink, icon: '▶' },
    { n: 'BULK MAILER', ev: '412k', usr: '2,810', delta: '+1.1%', color: M.teal, icon: '✉' },
    { n: 'EMAIL EXTRACTOR', ev: '184k', usr: '1,625', delta: '−3.4%', color: M.yellow, icon: '⌖' },
  ];
  return (
    <MShell active="apps" seed={2}>
      <div style={{ position: 'relative', zIndex: 2, padding: '22px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <div style={{ fontSize: 60, fontWeight: 900, letterSpacing: -2, lineHeight: 1 }}>apps <span style={{ color: M.pink }}>·</span> <span style={{ fontStyle: 'italic', opacity: 0.4 }}>all three</span></div>
          <Tag bg={M.yellow} rot={2}>LIVE</Tag>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18, marginTop: 26 }}>
          {apps.map((a, i) => (
            <MCard key={a.n} bg={M.cream} rot={[-1, 0.8, -0.4][i]}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 44, height: 44, background: a.color, border: `2.5px solid ${M.black}`, display: 'grid', placeItems: 'center', fontSize: 22, fontWeight: 900, boxShadow: `3px 3px 0 ${M.black}` }}>{a.icon}</div>
                <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: -0.5 }}>{a.n}</div>
              </div>
              <div style={{ borderTop: `2.5px dashed ${M.black}`, marginTop: 14 }} />
              <div style={{ fontSize: 52, fontWeight: 900, lineHeight: 1, letterSpacing: -1.5, marginTop: 12 }}>{a.ev}</div>
              <div style={{ fontSize: 11, letterSpacing: 2, fontWeight: 700, opacity: 0.6 }}>EVENTS · 24H</div>
              <div style={{ display: 'flex', gap: 16, marginTop: 14, fontSize: 13 }}>
                <div><div style={{ fontSize: 10, opacity: 0.6, fontWeight: 700 }}>USERS</div><div style={{ fontWeight: 900, fontSize: 18 }}>{a.usr}</div></div>
                <div><div style={{ fontSize: 10, opacity: 0.6, fontWeight: 700 }}>WOW</div><div style={{ fontWeight: 900, fontSize: 18, color: a.delta[0] === '+' ? M.black : M.pink }}>{a.delta}</div></div>
              </div>
              {/* chunky bar chart */}
              <svg width="100%" height="60" viewBox="0 0 240 60" style={{ marginTop: 14 }}>
                {[30,38,35,42,40,48,55,52,58,62].map((v,j) => (
                  <rect key={j} x={j*24 + 4} y={60 - v} width="18" height={v} fill={a.color} stroke={M.black} strokeWidth="2" />
                ))}
              </svg>
              <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
                <MBtn sm bg={a.color}>open ↗</MBtn>
                <MBtn sm bg={M.cream} color={M.black}>alerts</MBtn>
              </div>
            </MCard>
          ))}
        </div>

        {/* combined events over time */}
        <MCard bg="#fff" rot={0.3} style={{ marginTop: 22 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
            <Tag bg={M.lilac} color={M.black} rot={-1}>COMBINED · EVENTS / HOUR</Tag>
            <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.6 }}>last 48 hours</div>
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', gap: 12, fontSize: 11, fontWeight: 700 }}>
              {apps.map(a => <span key={a.n} style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 12, height: 12, background: a.color, border: `2px solid ${M.black}` }} />{a.n}</span>)}
            </div>
          </div>
          <svg width="100%" height="160" viewBox="0 0 1120 160" style={{ marginTop: 10 }}>
            {Array.from({length: 48}).map((_,h) => {
              const x = h * 22 + 4;
              const clip = 20 + Math.sin(h/24*Math.PI*2)*12 + Math.abs(Math.cos(h*0.5))*10;
              const mail = 12 + Math.abs(Math.sin(h*0.4))*8;
              const extr = 6 + Math.abs(Math.cos(h*0.7))*5;
              return (
                <g key={h}>
                  <rect x={x} y={160-extr*2.5} width="16" height={extr*2.5} fill={M.yellow} stroke={M.black} strokeWidth="1.5"/>
                  <rect x={x} y={160-(extr+mail)*2.5} width="16" height={mail*2.5} fill={M.teal} stroke={M.black} strokeWidth="1.5"/>
                  <rect x={x} y={160-(extr+mail+clip)*2.5} width="16" height={clip*2.5} fill={M.pink} stroke={M.black} strokeWidth="1.5"/>
                </g>
              );
            })}
          </svg>
        </MCard>
      </div>
    </MShell>
  );
}

// ============= FUNNEL =============
function MemFunnel() {
  const steps = [
    { label: 'INSTALL', v: 12847, pct: 100, color: M.pink },
    { label: 'ACCOUNT', v: 9505, pct: 74, color: M.teal },
    { label: 'FIRST VIDEO', v: 6167, pct: 48, color: M.yellow },
    { label: 'FIRST EXPORT', v: 4111, pct: 32, color: M.lilac },
    { label: 'SUBSCRIBED', v: 2312, pct: 18, color: M.pink },
  ];
  return (
    <MShell active="funnels" seed={3}>
      <div style={{ position: 'relative', zIndex: 2, padding: '22px 28px' }}>
        <Tag bg={M.pink} color={M.cream} rot={-1}>SPECIAL REPORT</Tag>
        <div style={{ fontSize: 62, fontWeight: 900, letterSpacing: -2, lineHeight: 0.95, marginTop: 10 }}>
          where the <span style={{ background: M.yellow, padding: '0 8px', border: `3.5px solid ${M.black}`, boxShadow: `6px 6px 0 ${M.black}`, display: 'inline-block', transform: 'skewX(-4deg)' }}>12,847</span> go.
        </div>
        <div style={{ fontSize: 15, opacity: 0.7, fontWeight: 500, marginTop: 10, maxWidth: 640 }}>
          five steps · four drop-offs · one big cliff between first video and first export.
        </div>

        {/* Funnel steps as chunky stacked blocks */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14, marginTop: 28, alignItems: 'end' }}>
          {steps.map((s, i) => (
            <div key={s.label}>
              <MCard bg={s.color} rot={(i-2)*0.8} style={{ height: 60 + s.pct * 2.2, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1, letterSpacing: -1 }}>{s.v.toLocaleString()}</div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2 }}>{s.pct}%</div>
              </MCard>
              <div style={{ marginTop: 10, fontSize: 12, fontWeight: 900, letterSpacing: 2, textAlign: 'center' }}>{s.label}</div>
              {i < steps.length - 1 && (
                <div style={{ textAlign: 'center', fontSize: 12, fontWeight: 700, color: M.pink, marginTop: 4, letterSpacing: 1 }}>
                  {['−26%','−35%','−33%','−44%'][i]}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* AI call-out on the cliff */}
        <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 18 }}>
          <MCard bg={M.cream} rot={-0.5}>
            <Tag bg={M.black} color={M.yellow}>THE CLIFF · STEP 3 → 4</Tag>
            <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.15, marginTop: 10 }}>
              First-video people drop off hardest at the first-export step.
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.55, marginTop: 10, opacity: 0.8 }}>
              2,056 users watched a video but never exported. AI traced 164 cases to a codec-missing error on macOS 14.3. Fix that bug and we recover an estimated <b style={{ background: M.yellow, padding: '0 4px' }}>+3pp conversion</b>.
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <MBtn sm bg={M.pink} color={M.cream}>open bug</MBtn>
              <MBtn sm bg={M.teal}>filter cohort</MBtn>
              <MBtn sm bg={M.cream} color={M.black}>pin →</MBtn>
            </div>
          </MCard>
          <MCard bg={M.lilac} rot={0.6}>
            <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>BIG NUMBER</div>
            <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 1, letterSpacing: -5, marginTop: 4 }}>18<span style={{ fontSize: 56 }}>%</span></div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>overall install → sub</div>
            <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>↓ 2.1pp vs last fortnight</div>
          </MCard>
        </div>
      </div>
    </MShell>
  );
}

// ============= ASK / CHAT =============
function MemAsk() {
  return (
    <MShell active="ask" seed={4}>
      <div style={{ position: 'relative', zIndex: 2, padding: '22px 28px', height: 'calc(100% - 72px)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <div style={{ fontSize: 60, fontWeight: 900, letterSpacing: -2, lineHeight: 1 }}>ask</div>
          <span style={{ fontSize: 18, fontStyle: 'italic', opacity: 0.5 }}>the AI analyst</span>
          <Tag bg={M.teal} rot={-2}>ONLINE</Tag>
        </div>

        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 18, marginTop: 18, minHeight: 0 }}>
          {/* chat column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, overflow: 'hidden' }}>
            {/* user msg */}
            <div style={{ alignSelf: 'flex-end', maxWidth: '80%' }}>
              <MCard bg={M.yellow} rot={0.5}>
                <div style={{ fontSize: 10, letterSpacing: 2, fontWeight: 900, opacity: 0.6 }}>GUS · 18:42</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>why did monday's onboarding fall off a cliff?</div>
              </MCard>
            </div>
            {/* AI msg with embedded chart */}
            <div style={{ maxWidth: '92%' }}>
              <MCard bg="#fff" rot={-0.5}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 30, height: 30, background: M.teal, border: `2px solid ${M.black}`, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 900 }}>AI</div>
                  <span style={{ fontSize: 10, letterSpacing: 2, fontWeight: 900, opacity: 0.6 }}>ANALYST · 18:42</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 500, marginTop: 10, lineHeight: 1.5 }}>
                  Monday's <b>onboarding_complete</b> rate hit <b style={{ background: M.pink, color: M.cream, padding: '0 4px' }}>52%</b> — down from a 69% weekday baseline. It correlates with an App Store feature (+340% unqualified traffic), and a first-run prompt that times out on slow networks.
                </div>
                {/* embedded chunky chart */}
                <div style={{ marginTop: 12, border: `2.5px solid ${M.black}`, padding: 10, background: M.cream }}>
                  <div style={{ fontSize: 10, letterSpacing: 2, fontWeight: 900, opacity: 0.6, marginBottom: 6 }}>ONBOARDING COMPLETION · LAST 4 MONDAYS</div>
                  <svg width="100%" height="90" viewBox="0 0 500 90">
                    {[69,64,58,52].map((v,i) => (
                      <g key={i}>
                        <rect x={i*120 + 30} y={90 - v} width="80" height={v} fill={[M.teal,M.teal,M.yellow,M.pink][i]} stroke={M.black} strokeWidth="2.5" />
                        <text x={i*120 + 70} y={90-v-6} textAnchor="middle" fontSize="13" fontWeight="900" fill={M.black}>{v}%</text>
                      </g>
                    ))}
                  </svg>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
                  <MBtn sm bg={M.teal}>show aso cohort</MBtn>
                  <MBtn sm bg={M.pink} color={M.cream}>open bug</MBtn>
                  <MBtn sm bg={M.cream} color={M.black}>pin</MBtn>
                  <MBtn sm bg={M.cream} color={M.black}>share</MBtn>
                </div>
              </MCard>
            </div>
            {/* user follow-up */}
            <div style={{ alignSelf: 'flex-end', maxWidth: '70%' }}>
              <MCard bg={M.yellow} rot={-0.3}>
                <div style={{ fontSize: 10, letterSpacing: 2, fontWeight: 900, opacity: 0.6 }}>GUS · 18:44</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>break it down by country.</div>
              </MCard>
            </div>

            <div style={{ flex: 1 }} />

            {/* input */}
            <div style={{ border: `3.5px solid ${M.black}`, background: '#fff', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: `5px 5px 0 ${M.black}`, transform: 'rotate(-0.3deg)' }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: M.pink }}>{'>'}</span>
              <span style={{ flex: 1, fontSize: 15, fontWeight: 500, fontStyle: 'italic', opacity: 0.5 }}>ask anything about 2.4M events…</span>
              <MBtn sm bg={M.black} color={M.yellow}>↵ ASK</MBtn>
            </div>
          </div>

          {/* right — suggested + context */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <MCard bg={M.lilac} rot={0.6}>
              <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>TRY ASKING</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10 }}>
                {[
                  'compare retention by acquisition source',
                  'show me churn risk for paid users',
                  'which event predicts week-2 return?',
                  'biggest revenue leak this week?',
                ].map(s => (
                  <div key={s} style={{ background: M.cream, border: `2.5px solid ${M.black}`, padding: '8px 12px', fontSize: 12, fontWeight: 600, boxShadow: `2px 2px 0 ${M.black}` }}>{s}</div>
                ))}
              </div>
            </MCard>
            <MCard bg={M.teal} rot={-0.5}>
              <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>CONTEXT</div>
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 8, lineHeight: 1.5 }}>
                3 apps · 14-day window<br/>
                ClipMind · Bulk Mailer · Email Extr.
              </div>
              <div style={{ marginTop: 10, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <MBtn sm bg={M.cream} color={M.black}>⚙ adjust scope</MBtn>
              </div>
            </MCard>
            <MCard bg={M.cream} rot={0.4} style={{ flex: 1 }}>
              <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>PINNED</div>
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 10, lineHeight: 1.7 }}>
                ★ paywall by device<br/>
                ★ monday drop thread<br/>
                ★ codec bug (macOS 14.3)
              </div>
            </MCard>
          </div>
        </div>
      </div>
    </MShell>
  );
}

Object.assign(window, { MemOverview, MemApps, MemFunnel, MemAsk });
