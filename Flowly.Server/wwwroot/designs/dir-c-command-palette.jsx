// Direction C — Command palette driven, minimal dashboard, ⌘K NL is primary

function DirCommandPalette() {
  return (
    <div style={{ width: 1200, height: 760, background: wf.paper, fontFamily: 'var(--wf-hand)', display: 'flex', flexDirection: 'column', border: `2px solid ${wf.line}`, position: 'relative' }}>
      {/* minimal chrome */}
      <div style={{ height: 38, borderBottom: `1.5px solid ${wf.line}`, display: 'flex', alignItems: 'center', padding: '0 16px' }}>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>≋ flowly</div>
        <div style={{ flex: 1 }} />
        <Box style={{ padding: '3px 10px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, opacity: 0.7 }} dashed>
          <span style={{ fontFamily: 'var(--wf-mono)' }}>⌘K</span>
          <span>ask anything</span>
        </Box>
      </div>

      {/* blurred dashboard underneath */}
      <div style={{ flex: 1, padding: 30, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, opacity: 0.35, filter: 'blur(1.5px)' }}>
        {[
          { l: 'DAU', v: '12.8k' },
          { l: 'WAU', v: '48.2k' },
          { l: 'EVENTS', v: '2.4M' },
          { l: 'CONVERT', v: '6.7%' },
        ].map(k => (
          <Box key={k.l} style={{ padding: 14 }} fill="#fff">
            <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6 }}>{k.l}</div>
            <div style={{ fontSize: 26, fontFamily: 'var(--wf-mono)' }}>{k.v}</div>
            <Sparkline width={180} height={30} />
          </Box>
        ))}
        <Box style={{ padding: 14, gridColumn: 'span 2', height: 200 }} fill="#fff">
          <FunnelViz width={440} height={170} />
        </Box>
        <Box style={{ padding: 14, gridColumn: 'span 2', height: 200 }} fill="#fff">
          <RetentionGrid cols={7} rows={5} cellSize={24} />
        </Box>
      </div>

      {/* the palette — the real UI */}
      <div style={{ position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)', width: 680, background: wf.paper, border: `2px solid ${wf.line}`, boxShadow: '8px 8px 0 rgba(0,0,0,0.15)' }}>
        <div style={{ padding: '16px 20px', borderBottom: `1.5px solid ${wf.line}`, display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontFamily: 'var(--wf-mono)', fontSize: 20, opacity: 0.5 }}>&gt;</span>
          <div style={{ flex: 1, fontSize: 18 }}>retention by cohort for march as a table_<span style={{ opacity: 0.3 }}>|</span></div>
          <Pill color={wf.yellowSoft}>generating…</Pill>
        </div>

        <div style={{ padding: '8px 12px', borderBottom: `1.5px dashed ${wf.ghost}`, fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1 }}>
          SUGGESTIONS · ↑↓ to navigate · ↵ to run · ⇧↵ as widget
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {[
            { icon: '⊞', text: 'generate widget · retention heatmap by cohort for march', hint: 'NL → widget', active: true },
            { icon: '⌕', text: 'query · retention by cohort for march', hint: 'ask data' },
            { icon: '⏿', text: 'recent · paywall drop-off ClipMind', hint: '2h ago' },
            { icon: '⌁', text: 'saved · weekly email bounce report', hint: 'saved' },
            { icon: '⚙', text: 'settings · retention policy', hint: 'navigate' },
          ].map((r, i) => (
            <div key={i} style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 12, background: r.active ? wf.accentSoft : 'transparent', borderBottom: `1px dotted ${wf.ghost}` }}>
              <span style={{ fontFamily: 'var(--wf-mono)', fontSize: 14, width: 20 }}>{r.icon}</span>
              <div style={{ flex: 1, fontSize: 13 }}>{r.text}</div>
              <Pill style={{ fontSize: 10 }}>{r.hint}</Pill>
            </div>
          ))}
        </div>

        {/* live preview of widget */}
        <div style={{ padding: 16, background: '#faf8f1', borderTop: `1.5px solid ${wf.line}` }}>
          <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1, marginBottom: 8 }}>LIVE PREVIEW</div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <RetentionGrid cols={7} rows={5} cellSize={22} />
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, flex: 1 }}>
              <div>cohort: march 2026</div>
              <div>type: heatmap (table)</div>
              <div>rows: signup week</div>
              <div>cols: d0 → d30</div>
              <div style={{ marginTop: 6, opacity: 0.6 }}>confidence: high · 14 similar queries cached</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <Btn primary small>+ add to dash</Btn>
              <Btn small dashed>refine</Btn>
            </div>
          </div>
        </div>
      </div>

      <Note style={{ position: 'absolute', top: 100, right: 40, transform: 'rotate(4deg)' }}>
        ⌘K is the entire product.<br/>everything else is read-only display.
      </Note>
    </div>
  );
}

window.DirCommandPalette = DirCommandPalette;
