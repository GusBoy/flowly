// Secondary sketches — funnel builder, onboarding, NL → widget generation

function SketchFunnelBuilder() {
  return (
    <div style={{ width: 900, height: 560, background: wf.paper, fontFamily: 'var(--wf-hand)', border: `2px solid ${wf.line}`, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontFamily: 'var(--wf-mono)', fontSize: 13, letterSpacing: 1 }}>FUNNEL BUILDER</span>
        <Pill color={wf.yellowSoft}>draft</Pill>
        <div style={{ flex: 1 }} />
        <Pill>last 14d ▾</Pill>
        <Pill>clipmind ▾</Pill>
        <Btn small primary>save funnel</Btn>
      </div>

      <div style={{ display: 'flex', gap: 20, flex: 1, minHeight: 0 }}>
        {/* step builder */}
        <div style={{ width: 340, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { n: 1, e: 'app_opened', filter: '' },
            { n: 2, e: 'video_import', filter: 'size_mb > 10' },
            { n: 3, e: 'edit_applied', filter: '' },
            { n: 4, e: 'export_completed', filter: 'format = mp4' },
          ].map(s => (
            <Box key={s.n} style={{ padding: 10, display: 'flex', gap: 10, alignItems: 'center' }} fill="#fff">
              <div style={{ width: 26, height: 26, border: `1.5px solid ${wf.line}`, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 12 }}>{s.n}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13 }}>{s.e}</div>
                {s.filter && <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, marginTop: 2 }}>where {s.filter}</div>}
              </div>
              <span style={{ opacity: 0.4, fontSize: 14 }}>⋮⋮</span>
            </Box>
          ))}
          <Box style={{ padding: 10, textAlign: 'center', fontSize: 12, opacity: 0.6 }} dashed>+ add step</Box>
          <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, marginTop: 10, letterSpacing: 1 }}>CONVERSION WINDOW</div>
          <Box style={{ padding: 8, display: 'flex', gap: 10, fontSize: 12 }} fill="#fff">
            <span>7 days</span>
            <div style={{ flex: 1, height: 4, background: wf.line, opacity: 0.15, marginTop: 8, position: 'relative' }}>
              <div style={{ position: 'absolute', width: 14, height: 14, borderRadius: '50%', background: wf.accent, top: -5, left: '30%' }} />
            </div>
          </Box>
        </div>

        {/* result */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Box style={{ padding: 14, flex: 1 }} fill="#fff">
            <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1, marginBottom: 10 }}>CONVERSION · 14D · 12,847 entered</div>
            <FunnelViz width={460} height={230} steps={[100, 72, 48, 26]} />
          </Box>
          <Box style={{ padding: 12, fontSize: 12 }} fill={wf.accentSoft}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: 'var(--wf-mono)' }}>ai insight</span>
              <Pill color="#fff" style={{ fontSize: 9 }}>beta</Pill>
            </div>
            <div style={{ marginTop: 6, lineHeight: 1.5 }}>
              Step 3 → 4 drop (54%) is 2× industry avg.<br/>
              Users who spend &gt; 90s in edit_applied convert 3.8× better. <u>see breakdown →</u>
            </div>
          </Box>
        </div>
      </div>
    </div>
  );
}

function SketchOnboarding() {
  return (
    <div style={{ width: 900, height: 560, background: wf.paper, fontFamily: 'var(--wf-hand)', border: `2px solid ${wf.line}`, display: 'flex' }}>
      {/* steps rail */}
      <div style={{ width: 220, borderRight: `1.5px solid ${wf.line}`, padding: 18 }}>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 12, letterSpacing: 1, marginBottom: 14 }}>CONNECT APP</div>
        {[
          ['create app', true, true],
          ['get API key', true, true],
          ['drop in FlowlyClient', true, false],
          ['fire first event', false, false],
          ['verify ingestion', false, false],
        ].map(([t, done, active], i) => (
          <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', alignItems: 'center', fontSize: 12 }}>
            <div style={{ width: 20, height: 20, border: `1.5px solid ${wf.line}`, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 10, background: done ? wf.line : 'transparent', color: done ? wf.paper : wf.ink }}>
              {done ? '✓' : i + 1}
            </div>
            <span style={{ fontWeight: active ? 700 : 400 }}>{t}</span>
          </div>
        ))}
      </div>

      {/* content */}
      <div style={{ flex: 1, padding: 28, display: 'flex', flexDirection: 'column', gap: 14, overflow: 'hidden' }}>
        <div>
          <div style={{ fontSize: 11, fontFamily: 'var(--wf-mono)', opacity: 0.5 }}>STEP 3 / 5</div>
          <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>Drop in the Swift client</div>
          <div style={{ fontSize: 13, opacity: 0.7, marginTop: 4, maxWidth: 540 }}>
            Paste FlowlyClient into your iOS/macOS app. One file. No dependencies. Events are batched & retried automatically.
          </div>
        </div>

        <Box style={{ padding: 0, overflow: 'hidden', flex: 1 }} fill={wf.dark}>
          <div style={{ padding: '6px 12px', fontFamily: 'var(--wf-mono)', fontSize: 10, color: wf.darkInk, opacity: 0.6, borderBottom: `1px solid ${wf.darkInk}22`, display: 'flex', justifyContent: 'space-between' }}>
            <span>FlowlyClient.swift</span>
            <span>⎘ copy</span>
          </div>
          <div style={{ padding: 14, fontFamily: 'var(--wf-mono)', fontSize: 11, color: wf.darkInk, lineHeight: 1.6 }}>
            <div><span style={{ color: '#ff8a6c' }}>import</span> Foundation</div>
            <div style={{ marginTop: 8 }}><span style={{ color: '#7bb5ff' }}>// 1. Initialize once in AppDelegate</span></div>
            <div>FlowlyClient.shared.configure(</div>
            <div>&nbsp;&nbsp;appId: <span style={{ color: '#a8e5a8' }}>"clipmind"</span>,</div>
            <div>&nbsp;&nbsp;apiKey: <span style={{ color: '#a8e5a8' }}>"fk_live_a3f…9e21"</span></div>
            <div>)</div>
            <div style={{ marginTop: 8 }}><span style={{ color: '#7bb5ff' }}>// 2. Track events anywhere</span></div>
            <div>FlowlyClient.shared.track(</div>
            <div>&nbsp;&nbsp;<span style={{ color: '#a8e5a8' }}>"export_completed"</span>,</div>
            <div>&nbsp;&nbsp;properties: [<span style={{ color: '#a8e5a8' }}>"format"</span>: <span style={{ color: '#a8e5a8' }}>"mp4"</span>, <span style={{ color: '#a8e5a8' }}>"duration"</span>: <span style={{ color: '#ffc56e' }}>120</span>]</div>
            <div>)</div>
          </div>
        </Box>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Box style={{ padding: 8, fontSize: 11, fontFamily: 'var(--wf-mono)', display: 'flex', alignItems: 'center', gap: 8 }} fill={wf.greenSoft}>
            <span>● listening…</span>
            <span style={{ opacity: 0.6 }}>waiting for first event from clipmind</span>
          </Box>
          <div style={{ flex: 1 }} />
          <Btn small>back</Btn>
          <Btn small primary>fire test event →</Btn>
        </div>
      </div>
    </div>
  );
}

function SketchNLWidget() {
  return (
    <div style={{ width: 900, height: 560, background: wf.paper, fontFamily: 'var(--wf-hand)', border: `2px solid ${wf.line}`, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 13, letterSpacing: 1 }}>NL → WIDGET · the 3-step loop</div>

      <div style={{ display: 'flex', gap: 14, flex: 1, minHeight: 0 }}>
        {/* step 1 — describe */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 11, fontFamily: 'var(--wf-mono)', opacity: 0.6 }}>1 · describe</div>
          <Box style={{ flex: 1, padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }} fill="#fff">
            <div style={{ fontSize: 12, opacity: 0.5 }}>type what you want →</div>
            <div style={{ fontSize: 14, border: `1px solid ${wf.line}`, padding: 8, minHeight: 60 }}>
              weekly DAU by platform as a stacked bar for the last 8 weeks
            </div>
            <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.5 }}>try: "bounce rate", "paid vs free", "session length histogram"</div>
          </Box>
        </div>

        <div style={{ alignSelf: 'center', fontSize: 20, opacity: 0.5 }}>→</div>

        {/* step 2 — preview */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 11, fontFamily: 'var(--wf-mono)', opacity: 0.6 }}>2 · preview</div>
          <Box style={{ flex: 1, padding: 12 }} fill="#fff">
            <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.5, marginBottom: 4 }}>WEEKLY DAU · iOS · macOS</div>
            <BarChart width={240} height={120} bars={[55, 62, 58, 70, 68, 75, 80, 82]} color={wf.line} />
            <div style={{ fontSize: 9, fontFamily: 'var(--wf-mono)', marginTop: 4, display: 'flex', justifyContent: 'space-between', opacity: 0.5 }}>
              <span>w-8</span><span>w-7</span><span>w-6</span><span>w-5</span><span>w-4</span><span>w-3</span><span>w-2</span><span>w-1</span>
            </div>
            <div style={{ marginTop: 10, padding: 8, border: `1px dashed ${wf.line}`, fontSize: 11, fontFamily: 'var(--wf-mono)' }}>
              type: bar_stacked<br/>
              y: count(distinct user_id)<br/>
              x: week(timestamp)<br/>
              group: platform<br/>
              range: last 8 weeks
            </div>
          </Box>
        </div>

        <div style={{ alignSelf: 'center', fontSize: 20, opacity: 0.5 }}>→</div>

        {/* step 3 — pin */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 11, fontFamily: 'var(--wf-mono)', opacity: 0.6 }}>3 · pin</div>
          <Box style={{ flex: 1, padding: 12 }} fill={wf.accentSoft}>
            <div style={{ fontSize: 13 }}>Add to which dashboard?</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10 }}>
              {['▾ main', '▸ onboarding health', '▸ monetization', '▸ ClipMind only', '+ new dashboard'].map(t => (
                <Box key={t} style={{ padding: 6, fontSize: 12 }} fill="#fff">{t}</Box>
              ))}
            </div>
            <div style={{ marginTop: 12, display: 'flex', gap: 6 }}>
              <Btn small>refine</Btn>
              <Btn small primary>pin →</Btn>
            </div>
          </Box>
        </div>
      </div>
    </div>
  );
}

window.SketchFunnelBuilder = SketchFunnelBuilder;
window.SketchOnboarding = SketchOnboarding;
window.SketchNLWidget = SketchNLWidget;
