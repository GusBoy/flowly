// Direction A — Chat-first dashboard
// AI conversation is the primary UI, charts render inline as responses

function DirChatFirst() {
  return (
    <div style={{ width: 1200, height: 760, background: wf.paper, fontFamily: 'var(--wf-hand)', display: 'flex', flexDirection: 'column', border: `2px solid ${wf.line}` }}>
      {/* top bar */}
      <div style={{ height: 42, borderBottom: `1.5px solid ${wf.line}`, display: 'flex', alignItems: 'center', padding: '0 16px', gap: 14 }}>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>≋ FLOWLY</div>
        <Pill color={wf.accentSoft}>• live</Pill>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 12 }}>clipmind ▾</span>
        <span style={{ fontSize: 12 }}>⚙</span>
        <PlaceholderImg w={24} h={24} />
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* left rail — conversation history */}
        <div style={{ width: 200, borderRight: `1.5px solid ${wf.line}`, padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', color: wf.line, opacity: 0.6, letterSpacing: 1 }}>THREADS</div>
          <Btn small style={{ transform: 'none', textAlign: 'center' }}>+ new thread</Btn>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
            {['funnel drop off march', 'retention after onboard', 'paywall conversion', 'email bounce spikes', 'device mix ios 18', 'license by region'].map((t, i) => (
              <div key={i} style={{ fontSize: 12, padding: '6px 8px', background: i === 0 ? wf.accentSoft : 'transparent', border: i === 0 ? `1px solid ${wf.line}` : 'none', cursor: 'pointer' }}>
                {t}
              </div>
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', color: wf.line, opacity: 0.6 }}>3 apps · 2.4M events</div>
        </div>

        {/* center — the conversation */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <div style={{ flex: 1, padding: '24px 40px', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* user message */}
            <div style={{ alignSelf: 'flex-end', maxWidth: '70%' }}>
              <Box fill={wf.blueSoft} style={{ borderRadius: 2 }}>
                <div style={{ fontSize: 13 }}>why are users dropping off the paywall in ClipMind?</div>
              </Box>
            </div>

            {/* ai response with inline chart */}
            <div style={{ maxWidth: '85%', display: 'flex', gap: 10 }}>
              <div style={{ width: 24, height: 24, border: `1.5px solid ${wf.line}`, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 10, fontFamily: 'var(--wf-mono)', flexShrink: 0 }}>ai</div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontSize: 13, lineHeight: 1.5 }}>
                  Looking at last 14 days — 3,214 users hit the paywall,<br/>
                  only 218 converted (6.7%). The biggest drop is between<br/>
                  <u>plan_viewed</u> and <u>trial_started</u>.
                </div>
                <Box style={{ padding: 14 }} fill="#fff">
                  <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, marginBottom: 8, letterSpacing: 1 }}>PAYWALL FUNNEL · 14D</div>
                  <FunnelViz width={500} height={120} steps={[100, 68, 22, 6.7]} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, fontFamily: 'var(--wf-mono)', marginTop: 6, opacity: 0.7 }}>
                    <span>paywall_viewed</span><span>plan_selected</span><span>trial_started</span><span>subscribed</span>
                  </div>
                </Box>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <Pill>📌 pin to dashboard</Pill>
                  <Pill>↗ open in builder</Pill>
                  <Pill>⎘ copy sql</Pill>
                </div>
              </div>
            </div>

            {/* follow-up */}
            <div style={{ alignSelf: 'flex-end', maxWidth: '60%' }}>
              <Box fill={wf.blueSoft}>
                <div style={{ fontSize: 13 }}>segment by device — iphone vs ipad</div>
              </Box>
            </div>

            <div style={{ maxWidth: '85%', display: 'flex', gap: 10 }}>
              <div style={{ width: 24, height: 24, border: `1.5px solid ${wf.line}`, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 10, fontFamily: 'var(--wf-mono)', flexShrink: 0 }}>ai</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, marginBottom: 8 }}>iPhone users convert 2.3× higher. Here's the split:</div>
                <Box style={{ padding: 10, display: 'flex', gap: 16, alignItems: 'center' }} fill="#fff">
                  <div>
                    <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6 }}>IPHONE</div>
                    <div style={{ fontSize: 28, fontFamily: 'var(--wf-mono)' }}>8.4%</div>
                    <Sparkline width={160} height={30} points={[5, 6, 7, 6, 8, 9, 8, 9, 10, 8, 9, 8]} />
                  </div>
                  <div style={{ width: 1, height: 60, background: wf.line, opacity: 0.3 }} />
                  <div>
                    <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6 }}>IPAD</div>
                    <div style={{ fontSize: 28, fontFamily: 'var(--wf-mono)' }}>3.6%</div>
                    <Sparkline width={160} height={30} points={[4, 3, 4, 3, 5, 4, 3, 4, 3, 3, 4, 3]} />
                  </div>
                </Box>
              </div>
            </div>
          </div>

          {/* composer */}
          <div style={{ padding: '12px 40px 20px' }}>
            <Note style={{ position: 'absolute', marginTop: -26, marginLeft: -4, transform: 'rotate(-2deg)' }}>NL query — core input</Note>
            <Box style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 10 }} fill="#fff">
              <span style={{ fontFamily: 'var(--wf-mono)', opacity: 0.5 }}>&gt;</span>
              <div style={{ flex: 1, borderBottom: `1px dashed ${wf.ghost}`, paddingBottom: 3, fontSize: 13, opacity: 0.5 }}>ask anything about your data…</div>
              <Pill color={wf.yellowSoft}>@clipmind</Pill>
              <Pill>last 14d</Pill>
              <Btn small primary>↵</Btn>
            </Box>
          </div>
        </div>

        {/* right rail — live context */}
        <div style={{ width: 220, borderLeft: `1.5px solid ${wf.line}`, padding: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1 }}>LIVE · LAST 60s</div>
            <div style={{ fontSize: 32, fontFamily: 'var(--wf-mono)' }}>1,204</div>
            <div style={{ fontSize: 11, opacity: 0.6 }}>events / 60s</div>
          </div>
          <Sparkline width={190} height={40} fill={wf.accentSoft} color={wf.accent} />
          <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1 }}>RECENT EVENTS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: 'var(--wf-mono)', fontSize: 10 }}>
            {['export_completed', 'video_import', 'edit_applied', 'paywall_viewed', 'session_start', 'export_started', 'campaign_created', 'email_sent'].map(e => (
              <div key={e} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', borderBottom: `1px dotted ${wf.ghost}` }}>
                <span>{e}</span>
                <span style={{ opacity: 0.5 }}>{Math.floor(Math.random() * 59) + 1}s</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

window.DirChatFirst = DirChatFirst;
