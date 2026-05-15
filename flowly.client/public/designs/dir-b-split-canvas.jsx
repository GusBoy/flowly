// Direction B — Split canvas: classic dashboard left, persistent AI chat rail right

function DirSplitCanvas() {
  return (
    <div style={{ width: 1200, height: 760, background: wf.paper, fontFamily: 'var(--wf-hand)', display: 'flex', flexDirection: 'column', border: `2px solid ${wf.line}` }}>
      {/* top bar */}
      <div style={{ height: 42, borderBottom: `1.5px solid ${wf.line}`, display: 'flex', alignItems: 'center', padding: '0 16px', gap: 14 }}>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>≋ FLOWLY</div>
        <div style={{ display: 'flex', gap: 2, marginLeft: 16 }}>
          {['dashboard', 'funnels', 'retention', 'events', 'users'].map((t, i) => (
            <div key={t} style={{ fontSize: 12, padding: '4px 10px', background: i === 0 ? wf.ink : 'transparent', color: i === 0 ? wf.paper : wf.ink }}>{t}</div>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <Pill>last 14 days ▾</Pill>
        <Pill>all apps ▾</Pill>
        <Btn small>+ widget</Btn>
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* main grid */}
        <div style={{ flex: 1, padding: 18, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridTemplateRows: 'auto auto 1fr', gap: 14, minWidth: 0, overflow: 'hidden' }}>
          {/* KPI tiles */}
          {[
            { label: 'DAU', value: '12,847', trend: '+8.2%', data: [20, 25, 22, 28, 30, 34, 38] },
            { label: 'WAU', value: '48,210', trend: '+3.1%', data: [40, 42, 41, 44, 46, 45, 48] },
            { label: 'EVENTS · 24h', value: '2.4M', trend: '-1.8%', data: [60, 55, 52, 58, 54, 51, 50] },
          ].map(k => (
            <Box key={k.label} style={{ padding: 14 }} fill="#fff">
              <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1 }}>{k.label}</div>
              <div style={{ fontSize: 28, fontFamily: 'var(--wf-mono)', marginTop: 2 }}>{k.value}</div>
              <div style={{ fontSize: 11, marginTop: 2 }}>{k.trend} <span style={{ opacity: 0.5 }}>vs prev 14d</span></div>
              <Sparkline width={200} height={32} points={k.data} color={wf.line} />
            </Box>
          ))}

          {/* Funnel widget */}
          <Box style={{ padding: 14, gridColumn: 'span 2' }} fill="#fff">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1 }}>ONBOARDING FUNNEL</div>
              <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6 }}>···</div>
            </div>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <FunnelViz width={360} height={130} steps={[100, 74, 48, 32, 18]} />
              <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, flex: 1 }}>
                {['install', 'account_created', 'first_video', 'first_export', 'subscribed'].map((s, i) => (
                  <div key={s} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderBottom: `1px dotted ${wf.ghost}` }}>
                    <span>{i + 1}. {s}</span>
                    <span>{[100, 74, 48, 32, 18][i]}%</span>
                  </div>
                ))}
              </div>
            </div>
          </Box>

          {/* Retention */}
          <Box style={{ padding: 14 }} fill="#fff">
            <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1, marginBottom: 10 }}>RETENTION · D1/D7/D30</div>
            <RetentionGrid cols={7} rows={5} cellSize={22} />
          </Box>

          {/* live feed */}
          <Box style={{ padding: 14, gridColumn: 'span 2' }} fill="#fff">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1 }}>LIVE FEED</div>
              <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6 }}>● streaming</div>
            </div>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, display: 'grid', gridTemplateColumns: '60px 1fr 80px 80px', gap: 6 }}>
              <div style={{ opacity: 0.5 }}>time</div>
              <div style={{ opacity: 0.5 }}>event</div>
              <div style={{ opacity: 0.5 }}>app</div>
              <div style={{ opacity: 0.5 }}>user</div>
              {[
                ['18:42:11', 'export_completed', 'ClipMind', 'u_9f2a'],
                ['18:42:09', 'video_import', 'ClipMind', 'u_0c11'],
                ['18:42:08', 'campaign_created', 'BulkMailer', 'u_4b8e'],
                ['18:42:07', 'paywall_viewed', 'ClipMind', 'u_7dd0'],
                ['18:42:06', 'extraction_started', 'EmailExtr', 'u_1122'],
                ['18:42:04', 'email_sent', 'BulkMailer', 'u_4b8e'],
              ].flatMap(row => row.map((cell, i) => (
                <div key={`${row[0]}-${i}`} style={{ padding: '3px 0', borderBottom: `1px dotted ${wf.ghost}` }}>{cell}</div>
              )))}
            </div>
          </Box>

          {/* top events */}
          <Box style={{ padding: 14 }} fill="#fff">
            <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1, marginBottom: 8 }}>TOP EVENTS · 24h</div>
            <BarChart width={220} height={100} bars={[92, 78, 65, 54, 48, 38, 28, 20]} color={wf.line} />
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 9, marginTop: 4, display: 'flex', justifyContent: 'space-between', opacity: 0.5 }}>
              <span>session</span><span>click</span><span>import</span><span>export</span>
            </div>
          </Box>
        </div>

        {/* chat rail */}
        <div style={{ width: 300, borderLeft: `1.5px solid ${wf.line}`, display: 'flex', flexDirection: 'column', background: '#faf8f1' }}>
          <div style={{ padding: '10px 14px', borderBottom: `1.5px solid ${wf.line}`, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 12, fontFamily: 'var(--wf-mono)', letterSpacing: 1 }}>AI ASSISTANT</span>
            <Pill color={wf.greenSoft} style={{ fontSize: 9 }}>● streaming</Pill>
            <div style={{ flex: 1 }} />
            <span style={{ fontSize: 10, opacity: 0.5 }}>⤢</span>
          </div>
          <div style={{ flex: 1, padding: 14, display: 'flex', flexDirection: 'column', gap: 12, overflow: 'hidden' }}>
            <div style={{ fontSize: 11, opacity: 0.6 }}>context: Dashboard · last 14d · all apps</div>
            <Box fill={wf.blueSoft} style={{ fontSize: 12 }}>what's the worst day for onboarding drop-off?</Box>
            <div style={{ fontSize: 12, lineHeight: 1.5 }}>
              Monday. <b>48%</b> of installs don't complete account creation on Mondays<br/>vs 31% average on weekdays.
            </div>
            <Box style={{ padding: 8 }} fill="#fff">
              <BarChart width={240} height={50} bars={[31, 28, 33, 48, 30, 25, 27]} color={wf.accent} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, fontFamily: 'var(--wf-mono)', marginTop: 3, opacity: 0.6 }}>
                <span>sun</span><span>mon</span><span>tue</span><span>wed</span><span>thu</span><span>fri</span><span>sat</span>
              </div>
            </Box>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              <Pill style={{ fontSize: 10 }}>+ pin</Pill>
              <Pill style={{ fontSize: 10 }}>why?</Pill>
              <Pill style={{ fontSize: 10 }}>drill into mondays</Pill>
            </div>
          </div>
          <div style={{ padding: 12, borderTop: `1.5px solid ${wf.line}` }}>
            <Box fill="#fff" style={{ padding: 8, fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ opacity: 0.4 }}>ask…</span>
              <div style={{ flex: 1 }} />
              <span style={{ fontSize: 10, opacity: 0.5, fontFamily: 'var(--wf-mono)' }}>⌘K</span>
            </Box>
          </div>
        </div>
      </div>
    </div>
  );
}

window.DirSplitCanvas = DirSplitCanvas;
