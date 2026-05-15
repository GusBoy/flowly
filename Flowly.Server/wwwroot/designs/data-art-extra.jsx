// Additional Data-art screens to complete the product
// (DAOverview, DAFunnel, DARetention, DAAsk already exist in data-art.jsx)

// ============== APPS LIST ==============
function DAApps() {
  const apps = [
    { name: 'ClipMind',         platform: 'iOS',    type: 'Video editor', users: 8412, events: 1842041, delta: '+8.2%', health: 'good',   color: DA.red },
    { name: 'Bulk Mailer Pro',  platform: 'macOS',  type: 'Email campaigns', users: 2810, events: 412088, delta: '+1.1%', health: 'good',  color: DA.blue },
    { name: 'Email Extractor',  platform: 'macOS',  type: 'Utility',    users: 1625, events: 184203, delta: '−3.4%', health: 'watch',  color: DA.ink },
  ];
  return (
    <DAShell active="apps">
      <div style={{ padding: '24px 40px' }}>
        <DAByline
          kicker="ALL APPS · 14 DAYS"
          headline="Three apps, one analyst, very different days."
          dek="A roll-call of the dogfood fleet. Side-by-side activity, with last-fortnight context for each."
          byline="14-day window · ending May 15"
        />

        {/* hero comparison — three columns of small multiples */}
        <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 36 }}>
          {apps.map(a => (
            <div key={a.name} style={{ borderTop: `2px solid ${a.color}`, paddingTop: 14 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.3, fontFamily: '"Source Serif 4", Georgia, serif' }}>{a.name}</div>
                  <div style={{ fontFamily: 'Helvetica', fontSize: 11, letterSpacing: 1, opacity: 0.55, textTransform: 'uppercase', marginTop: 2 }}>{a.platform} · {a.type}</div>
                </div>
                <span style={{ fontFamily: 'Helvetica', fontSize: 11, color: a.health === 'good' ? DA.green : DA.yellow, letterSpacing: 1, fontWeight: 700 }}>● {a.health.toUpperCase()}</span>
              </div>

              {/* big stat */}
              <div style={{ fontSize: 56, fontWeight: 300, letterSpacing: -2, lineHeight: 1, marginTop: 18, fontFamily: '"Source Serif 4", Georgia, serif' }}>{(a.events/1000).toFixed(0)}<span style={{ fontSize: 24 }}>k</span></div>
              <div style={{ fontFamily: 'Helvetica', fontSize: 11, letterSpacing: 1, opacity: 0.55, textTransform: 'uppercase' }}>events · 24h <span style={{ color: a.delta[0] === '+' ? DA.green : DA.red, marginLeft: 8 }}>{a.delta}</span></div>

              {/* sparkline */}
              <svg width="100%" height="50" viewBox="0 0 300 50" style={{ marginTop: 16 }}>
                <defs>
                  <linearGradient id={`da-app-${a.name}`} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor={a.color} stopOpacity="0.35"/>
                    <stop offset="100%" stopColor={a.color} stopOpacity="0"/>
                  </linearGradient>
                </defs>
                {(() => {
                  const pts = Array.from({length: 14}).map((_,i) => {
                    const seed = a.name.length + i*7;
                    return 12 + (Math.sin(seed*1.3) + 1) * 14 + (i * (a.delta[0] === '+' ? 1 : -0.5));
                  });
                  const path = pts.map((v,i) => `${i===0?'M':'L'} ${i*22} ${50 - v}`).join(' ');
                  return (
                    <g>
                      <path d={`${path} L 286 50 L 0 50 Z`} fill={`url(#da-app-${a.name})`}/>
                      <path d={path} stroke={a.color} strokeWidth="1.5" fill="none"/>
                    </g>
                  );
                })()}
              </svg>

              {/* secondary stats grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16, fontFamily: 'Helvetica' }}>
                {[
                  ['Users · 14d', a.users.toLocaleString()],
                  ['Sessions',    Math.floor(a.users * 2.8).toLocaleString()],
                  ['Crashes',     `${(0.04 + a.users*0.00002).toFixed(2)}%`],
                  ['Median session', a.platform === 'iOS' ? '3m 24s' : '12m 08s'],
                ].map(([k,v]) => (
                  <div key={k} style={{ borderTop: `1px solid ${DA.ink}22`, paddingTop: 6 }}>
                    <div style={{ fontSize: 10, letterSpacing: 1, opacity: 0.5, textTransform: 'uppercase' }}>{k}</div>
                    <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>{v}</div>
                  </div>
                ))}
              </div>

              {/* signature event for each */}
              <div style={{ borderTop: `1px solid ${DA.ink}33`, marginTop: 18, paddingTop: 12, fontFamily: 'Helvetica', fontSize: 12, fontStyle: 'italic', opacity: 0.7 }}>
                Signature event: <b style={{ fontStyle: 'normal', color: a.color, fontFamily: 'JetBrains Mono, monospace', fontSize: 11 }}>{['export_completed','campaign_sent','extraction_done'][apps.indexOf(a)]}</b>
              </div>
            </div>
          ))}
        </div>

        {/* shared callout */}
        <div style={{ marginTop: 32, borderTop: `1px solid ${DA.ink}`, paddingTop: 18, display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 30 }}>
          <div style={{ fontFamily: '"Source Serif 4", Georgia, serif', fontSize: 22, fontWeight: 600, lineHeight: 1.25, letterSpacing: -0.3 }}>
            One observation, across all three.
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.6, opacity: 0.85, fontFamily: '"Source Serif 4", Georgia, serif' }}>
            Friday afternoons are the only time-window where all three apps see traffic above their fortnight average simultaneously.
            Whatever the reason — content makers wrapping the week, marketers sending the last campaign, hobbyists clearing inboxes —
            it's the one moment Flowly's events stream becomes genuinely correlated.
          </div>
        </div>
      </div>
    </DAShell>
  );
}

// ============== LIVE EVENTS ==============
function DALive() {
  const events = [
    { t: '18:42:11.204', name: 'export_completed',    app: 'ClipMind', u: 'u_9f2a1b', meta: 'format=mp4 dur=128', c: DA.red },
    { t: '18:42:09.872', name: 'video_import',        app: 'ClipMind', u: 'u_0c117d', meta: 'size=45MB codec=h264', c: DA.ink },
    { t: '18:42:08.441', name: 'edit_applied',        app: 'ClipMind', u: 'u_9f2a1b', meta: 'tool=crop', c: DA.ink },
    { t: '18:42:07.112', name: 'paywall_viewed',      app: 'ClipMind', u: 'u_7dd0ee', meta: 'plan=pro_annual', c: DA.yellow },
    { t: '18:42:05.998', name: 'subscription_started', app: 'ClipMind', u: 'u_7dd0ee', meta: 'price=49.99', c: DA.green },
    { t: '18:42:04.221', name: 'session_start',       app: 'Bulk Mailer', u: 'u_3ab812', meta: 'os=macOS14.5', c: DA.blue },
    { t: '18:42:02.110', name: 'campaign_created',    app: 'Bulk Mailer', u: 'u_5fab30', meta: 'recipients=2,400', c: DA.blue },
    { t: '18:42:00.554', name: 'export_failed',       app: 'ClipMind', u: 'u_8ddaac', meta: 'err=codec_missing', c: DA.red, alert: true },
    { t: '18:41:58.190', name: 'edit_applied',        app: 'ClipMind', u: 'u_0c117d', meta: 'tool=transition', c: DA.ink },
    { t: '18:41:56.771', name: 'extraction_started',  app: 'Email Extr.', u: 'u_1122aa', meta: 'source=outlook', c: DA.ink },
    { t: '18:41:55.002', name: 'video_import',        app: 'ClipMind', u: 'u_3ab812', meta: 'size=89MB', c: DA.ink },
  ];
  return (
    <DAShell active="live">
      <div style={{ padding: '24px 40px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 36, height: 'calc(100% - 50px)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <DAByline
            kicker="LIVE FEED · STREAMING"
            headline="Right now, your apps are doing 1,204 things a minute."
            dek="Unedited dispatches from ClipMind, Bulk Mailer and Email Extractor. Red rows are anomalies that the AI has flagged for a closer look."
            byline="Wire opened 14d 03:42 ago"
          />
          <div style={{ marginTop: 18, flex: 1, overflow: 'hidden', borderTop: `1px solid ${DA.ink}`, paddingTop: 6 }}>
            <div style={{ fontFamily: 'Helvetica', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', opacity: 0.5, display: 'grid', gridTemplateColumns: '90px 1fr 110px 80px 1fr', padding: '6px 0' }}>
              <span>time</span><span>event</span><span>app</span><span>user</span><span>meta</span>
            </div>
            {events.map((e, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '90px 1fr 110px 80px 1fr',
                padding: '8px 0', borderTop: `1px solid ${DA.ink}11`,
                background: e.alert ? `${DA.red}10` : 'transparent',
                fontFamily: 'JetBrains Mono, monospace', fontSize: 12,
              }}>
                <span style={{ opacity: 0.55 }}>{e.t}</span>
                <span style={{ color: e.c, fontWeight: 600 }}>{e.alert && '⚑ '}{e.name}</span>
                <span style={{ fontStyle: 'italic', opacity: 0.75 }}>{e.app}</span>
                <span style={{ opacity: 0.65 }}>{e.u}</span>
                <span style={{ opacity: 0.6 }}>{e.meta}</span>
              </div>
            ))}
            <div style={{ marginTop: 4, padding: '8px 0', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, opacity: 0.6 }}>▌ tailing…</div>
          </div>
        </div>

        {/* sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, fontFamily: 'Helvetica' }}>
          <div style={{ borderLeft: `2px solid ${DA.red}`, paddingLeft: 14 }}>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.55 }}>Stop press</div>
            <div style={{ fontFamily: '"Source Serif 4", Georgia, serif', fontSize: 18, fontWeight: 600, lineHeight: 1.25, marginTop: 6 }}>
              8 export_failed in the last 2 minutes.
            </div>
            <div style={{ fontSize: 12, lineHeight: 1.5, marginTop: 8, opacity: 0.85 }}>
              AI traces the spike to a codec-missing error in ClipMind v3.2.1. Recommended: roll back v3.2.1 on macOS 14.3.
            </div>
            <div style={{ marginTop: 10, fontSize: 11, color: DA.red, letterSpacing: 1, fontWeight: 700 }}>→ INVESTIGATE</div>
          </div>

          <div>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.55, marginBottom: 8 }}>Filing rate · 60s</div>
            <div style={{ fontSize: 56, fontWeight: 300, letterSpacing: -2, lineHeight: 1, fontFamily: '"Source Serif 4", Georgia, serif' }}>1,204</div>
            <div style={{ fontSize: 11, opacity: 0.6 }}>events / min across 3 bureaus</div>
            <svg width="100%" height="50" viewBox="0 0 240 50" style={{ marginTop: 8 }}>
              {Array.from({length: 60}).map((_,i) => {
                const h = 8 + Math.abs(Math.sin(i*0.4 + 1.3)) * 35 + Math.random()*4;
                return <rect key={i} x={i*4} y={50-h} width="3" height={h} fill={DA.ink} opacity="0.6" />;
              })}
            </svg>
          </div>

          <div>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.55, marginBottom: 8 }}>Filters</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['all apps', 'ClipMind', 'Bulk Mailer', 'Email Extr.'].map((f,i) => (
                <span key={f} style={{ padding: '4px 10px', border: `1px solid ${DA.ink}`, fontSize: 11, fontWeight: 600, background: i === 0 ? DA.ink : 'transparent', color: i === 0 ? DA.bg : DA.ink }}>{f}</span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
              {['errors only', 'paid users', 'first session'].map(f => (
                <span key={f} style={{ padding: '4px 10px', border: `1px solid ${DA.ink}66`, fontSize: 11, fontStyle: 'italic', opacity: 0.7 }}>{f}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DAShell>
  );
}

// ============== NL → WIDGET ==============
function DAWidget() {
  return (
    <DAShell active="widget">
      <div style={{ padding: '24px 40px' }}>
        <DAByline
          kicker="WIDGET STUDIO · NATURAL LANGUAGE"
          headline="Describe a chart in a sentence. We'll typeset it."
          dek="The Almanac of widgets. Tell the AI what you want, watch it draw, then pin it to a dashboard."
          byline="3-step loop: describe → preview → pin"
        />

        <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 36 }}>
          {/* describe */}
          <div>
            <DAFigLabel n="1" title="Describe" hint="A sentence. Anything you'd ask in a meeting." />
            <div style={{ border: `1px solid ${DA.ink}`, padding: 16, background: DA.paper, minHeight: 160 }}>
              <div style={{ fontFamily: '"Source Serif 4", Georgia, serif', fontSize: 17, lineHeight: 1.5 }}>
                "Retention by acquisition source, for installs from April, as a heatmap with weekly cohorts."
              </div>
              <div style={{ marginTop: 14, fontFamily: 'Helvetica', fontSize: 11, opacity: 0.55, letterSpacing: 1 }}>
                try: bounce rate · paid vs free · session length distribution
              </div>
            </div>
            <div style={{ fontFamily: 'Helvetica', fontSize: 11, opacity: 0.55, marginTop: 10, fontStyle: 'italic' }}>
              AI compiled this into a TimescaleDB query and a chart spec in 410ms.
            </div>
          </div>

          {/* preview */}
          <div>
            <DAFigLabel n="2" title="Preview" hint="The AI's interpretation. Edit anything below." />
            <div style={{ border: `1px solid ${DA.ink}`, padding: 16, background: DA.paper, minHeight: 240 }}>
              <div style={{ fontFamily: 'Helvetica', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.55 }}>RETENTION · APRIL COHORTS · BY SOURCE</div>
              {/* mini heatmap */}
              <div style={{ display: 'grid', gridTemplateColumns: '80px repeat(6, 1fr)', gap: 2, marginTop: 10, fontFamily: 'Helvetica', fontSize: 9 }}>
                <div />
                {['D1','D3','D7','D14','D30','D60'].map(h => <div key={h} style={{ textAlign: 'center', opacity: 0.6 }}>{h}</div>)}
                {[
                  ['Organic',  [88, 72, 54, 42, 28, 18], DA.green],
                  ['WOM',      [82, 68, 50, 36, 22, 14], DA.green],
                  ['Search',   [70, 52, 36, 24, 14, 8],  DA.ink],
                  ['Paid',     [65, 45, 30, 18, 11, 6],  DA.ink],
                  ['ASO',      [42, 22, 12, 8, 6, 3],    DA.red],
                ].map(([label, vals, color], r) => (
                  <React.Fragment key={r}>
                    <div style={{ padding: '4px 4px', textAlign: 'right', fontWeight: 600 }}>{label}</div>
                    {vals.map((v, c) => (
                      <div key={c} style={{ background: color, opacity: v / 100 * 0.85 + 0.1, color: v > 35 ? '#fff' : DA.ink, textAlign: 'center', padding: '6px 0', fontWeight: 600 }}>
                        {v}%
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, marginTop: 14, padding: 8, background: `${DA.ink}08`, border: `1px solid ${DA.ink}22`, lineHeight: 1.6 }}>
                type: heatmap<br/>
                rows: acquisition_source<br/>
                cols: cohort_day [1,3,7,14,30,60]<br/>
                metric: retained_pct
              </div>
            </div>
          </div>

          {/* pin */}
          <div>
            <DAFigLabel n="3" title="Pin" hint="Choose where this lives." />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontFamily: 'Helvetica' }}>
              {[
                { name: 'Overview',          desc: '12 widgets · main dashboard',  active: false },
                { name: 'Retention deep-dive', desc: '6 widgets · gus only',       active: true },
                { name: 'Acquisition review', desc: '4 widgets · shared with team', active: false },
                { name: '+ New dashboard',   desc: 'create from this widget',      active: false, ghost: true },
              ].map(d => (
                <div key={d.name} style={{
                  padding: '12px 14px',
                  border: `1px solid ${d.active ? DA.red : DA.ink + '44'}`,
                  background: d.active ? `${DA.red}10` : DA.paper,
                  fontStyle: d.ghost ? 'italic' : 'normal',
                  opacity: d.ghost ? 0.6 : 1,
                }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{d.name}</div>
                  <div style={{ fontSize: 11, opacity: 0.6, marginTop: 2 }}>{d.desc}</div>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button style={{ flex: 1, padding: '10px 14px', background: DA.red, color: '#fff', border: 'none', fontSize: 13, fontWeight: 700, letterSpacing: 0.5, cursor: 'pointer' }}>Pin →</button>
                <button style={{ padding: '10px 14px', background: 'transparent', color: DA.ink, border: `1px solid ${DA.ink}`, fontSize: 13, fontWeight: 600, letterSpacing: 0.3, cursor: 'pointer' }}>Refine</button>
              </div>
            </div>
          </div>
        </div>

        {/* recent widgets */}
        <div style={{ marginTop: 28, borderTop: `1px solid ${DA.ink}`, paddingTop: 16 }}>
          <DAFigLabel n="—" title="Recent placements" hint="Last 4 widgets you typesetted." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginTop: 8, fontFamily: 'Helvetica' }}>
            {[
              { t: 'Weekly email bounce rate', d: '2d ago', dash: 'Bulk Mailer' },
              { t: 'Paywall by device',         d: '5d ago', dash: 'Overview' },
              { t: 'Session duration histogram', d: '1w ago', dash: 'Retention' },
              { t: 'Export format mix',         d: '2w ago', dash: 'ClipMind' },
            ].map(w => (
              <div key={w.t} style={{ borderLeft: `2px solid ${DA.ink}33`, paddingLeft: 10 }}>
                <div style={{ fontFamily: '"Source Serif 4", Georgia, serif', fontSize: 14, fontStyle: 'italic', fontWeight: 600 }}>"{w.t}"</div>
                <div style={{ fontSize: 10, letterSpacing: 1, opacity: 0.55, textTransform: 'uppercase', marginTop: 4 }}>{w.d} · pinned to {w.dash}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DAShell>
  );
}

// ============== CONNECT APP ==============
function DAConnect() {
  return (
    <DAShell active="connect">
      <div style={{ padding: '24px 40px' }}>
        <DAByline
          kicker="ADD AN APP · ONBOARDING"
          headline="Drop in five lines of Swift. Watch the events arrive."
          dek="One file. No dependencies. Batches in the background, retries on failure, queues offline. Same client used by all three dogfood apps."
          byline="Step 3 of 5 · waiting for first event"
        />

        <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 36 }}>
          {/* code panel */}
          <div>
            <DAFigLabel n="1" title="FlowlyClient.swift" hint="Initialize once. Track anywhere." />
            <div style={{ background: '#1a1a1a', color: '#e8e6df', padding: 22, fontFamily: 'JetBrains Mono, monospace', fontSize: 13, lineHeight: 1.7, position: 'relative' }}>
              <div style={{ position: 'absolute', top: 10, right: 14, fontSize: 11, opacity: 0.5, cursor: 'pointer' }}>⎘ copy</div>
              <div><span style={{ color: '#ff8a6c' }}>import</span> Foundation</div>
              <div style={{ marginTop: 12, color: '#7bb5ff', opacity: 0.7 }}>// 1. Initialize once in AppDelegate</div>
              <div>FlowlyClient.shared.configure(</div>
              <div>&nbsp;&nbsp;appId: <span style={{ color: '#a8e5a8' }}>"clipmind"</span>,</div>
              <div>&nbsp;&nbsp;apiKey: <span style={{ color: '#a8e5a8' }}>"fk_live_a3f…9e21"</span></div>
              <div>)</div>
              <div style={{ marginTop: 12, color: '#7bb5ff', opacity: 0.7 }}>// 2. Track events anywhere</div>
              <div>FlowlyClient.shared.track(</div>
              <div>&nbsp;&nbsp;<span style={{ color: '#a8e5a8' }}>"export_completed"</span>,</div>
              <div>&nbsp;&nbsp;properties: [</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#a8e5a8' }}>"format"</span>: <span style={{ color: '#a8e5a8' }}>"mp4"</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#a8e5a8' }}>"duration"</span>: <span style={{ color: '#ffc56e' }}>120</span></div>
              <div>&nbsp;&nbsp;]</div>
              <div>)</div>
            </div>

            <div style={{ marginTop: 14, padding: 14, background: `${DA.green}15`, border: `1px solid ${DA.green}`, fontFamily: 'Helvetica', fontSize: 13, display: 'flex', gap: 12, alignItems: 'center' }}>
              <span style={{ color: DA.green, fontSize: 18 }}>●</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, letterSpacing: 0.3 }}>Listening for the first event…</div>
                <div style={{ opacity: 0.7, marginTop: 2, fontSize: 12 }}>Run the app on a device or simulator. We'll detect the first track() call and verify the schema.</div>
              </div>
            </div>
          </div>

          {/* steps and key */}
          <div style={{ fontFamily: 'Helvetica' }}>
            <DAFigLabel n="2" title="Your API key" hint="Treat it like a password. Rotate any time." />
            <div style={{ padding: 14, background: DA.paper, border: `1px solid ${DA.ink}`, fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>
              <div style={{ opacity: 0.55, fontSize: 10, letterSpacing: 1, marginBottom: 6 }}>X-FLOWLY-KEY</div>
              <div>fk_live_a3f4b21c…9e21<span style={{ opacity: 0.4, marginLeft: 10 }}>● ● ● ● ● ●</span></div>
              <div style={{ marginTop: 10, display: 'flex', gap: 8, fontSize: 11, fontFamily: 'Helvetica' }}>
                <span style={{ opacity: 0.6 }}>⎘ copy</span>
                <span style={{ opacity: 0.6 }}>↻ rotate</span>
                <span style={{ opacity: 0.6, marginLeft: 'auto', fontStyle: 'italic' }}>created May 14</span>
              </div>
            </div>

            <div style={{ marginTop: 24 }}>
              <DAFigLabel n="3" title="Setup checklist" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {[
                  ['Create app',           true],
                  ['Get API key',          true],
                  ['Drop in FlowlyClient', true],
                  ['Fire first event',     false, 'waiting'],
                  ['Verify ingestion',     false],
                ].map(([t, done, status], i) => (
                  <div key={t} style={{ display: 'flex', gap: 12, padding: '10px 0', borderTop: `1px solid ${DA.ink}22`, fontSize: 13, alignItems: 'center' }}>
                    <span style={{ width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', background: done ? DA.ink : 'transparent', color: done ? '#fff' : DA.ink, border: `1.5px solid ${DA.ink}`, fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                      {done ? '✓' : i+1}
                    </span>
                    <span style={{ flex: 1, opacity: done ? 0.55 : 1, textDecoration: done ? 'line-through' : 'none' }}>{t}</span>
                    {status && <span style={{ fontSize: 10, color: DA.yellow, letterSpacing: 1, fontWeight: 700 }}>{status.toUpperCase()}</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DAShell>
  );
}

Object.assign(window, { DAApps, DALive, DAWidget, DAConnect });
