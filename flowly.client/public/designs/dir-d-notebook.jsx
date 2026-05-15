// Direction D — Notebook / analytics doc style (Hex/Observable inspired, original)

function DirNotebook() {
  return (
    <div style={{ width: 1200, height: 760, background: wf.paper, fontFamily: 'var(--wf-hand)', display: 'flex', border: `2px solid ${wf.line}` }}>
      {/* left TOC */}
      <div style={{ width: 210, borderRight: `1.5px solid ${wf.line}`, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>≋ FLOWLY</div>
        <Box style={{ padding: 8, fontSize: 11 }} dashed>+ new notebook</Box>
        <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1, marginTop: 8 }}>NOTEBOOKS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
          {[
            ['📓 Q1 product review', true],
            ['📓 ClipMind paywall', false],
            ['📓 email bounce post-mortem', false],
            ['📓 retention deep dive', false],
            ['📓 scratch pad', false],
          ].map(([t, a], i) => (
            <div key={i} style={{ padding: '5px 8px', background: a ? wf.ink : 'transparent', color: a ? wf.paper : wf.ink }}>{t}</div>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.5 }}>autosaved · 2s ago</div>
      </div>

      {/* doc */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '10px 40px', borderBottom: `1.5px solid ${wf.line}`, display: 'flex', gap: 10, alignItems: 'center', fontSize: 11 }}>
          <span style={{ opacity: 0.5 }}>notebooks /</span>
          <span style={{ fontWeight: 700 }}>Q1 product review</span>
          <div style={{ flex: 1 }} />
          <Pill color={wf.greenSoft}>● live data</Pill>
          <Pill>share</Pill>
          <Btn small primary>run all</Btn>
        </div>

        <div style={{ flex: 1, padding: '28px 60px', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <div style={{ fontSize: 30, fontWeight: 700, marginBottom: 4 }}>Q1 2026 — where are we losing users?</div>
            <div style={{ fontSize: 13, opacity: 0.6 }}>gus · 2 min read · 4 queries · last run 18:42</div>
          </div>

          {/* text block */}
          <div style={{ fontSize: 13, lineHeight: 1.6, maxWidth: 720 }}>
            Across the three dogfood apps, we saw <b>48k</b> weekly actives in March.
            ClipMind drove 68% of engagement but Bulk Mailer Pro led in paid conversion.
            Let's look at the funnel breakdown per app.
          </div>

          {/* query cell */}
          <Box style={{ padding: 0, overflow: 'hidden' }} fill="#fff">
            <div style={{ padding: '8px 14px', borderBottom: `1px dashed ${wf.ghost}`, display: 'flex', alignItems: 'center', gap: 10, background: '#faf8f1' }}>
              <span style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, opacity: 0.5 }}>[1]</span>
              <span style={{ fontSize: 12 }}>funnel by app — march</span>
              <Pill color={wf.blueSoft} style={{ fontSize: 9 }}>NL</Pill>
              <div style={{ flex: 1 }} />
              <span style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.5 }}>410ms</span>
              <span style={{ fontSize: 10, opacity: 0.5 }}>▸ sql</span>
            </div>
            <div style={{ padding: 14, display: 'flex', gap: 18 }}>
              <div>
                <div style={{ fontSize: 9, fontFamily: 'var(--wf-mono)', opacity: 0.6, marginBottom: 4 }}>CLIPMIND</div>
                <FunnelViz width={200} height={100} steps={[100, 70, 42, 18]} />
              </div>
              <div>
                <div style={{ fontSize: 9, fontFamily: 'var(--wf-mono)', opacity: 0.6, marginBottom: 4 }}>BULK MAILER</div>
                <FunnelViz width={200} height={100} steps={[100, 82, 64, 38]} />
              </div>
              <div>
                <div style={{ fontSize: 9, fontFamily: 'var(--wf-mono)', opacity: 0.6, marginBottom: 4 }}>EMAIL EXTRACTOR</div>
                <FunnelViz width={200} height={100} steps={[100, 55, 28, 12]} />
              </div>
            </div>
          </Box>

          <div style={{ fontSize: 13, lineHeight: 1.6, maxWidth: 720 }}>
            Email Extractor shows the sharpest drop — only 12% activate. Retention tells a similar story:
          </div>

          {/* inline retention */}
          <Box style={{ padding: 14, display: 'flex', gap: 16, alignItems: 'center' }} fill="#fff">
            <div>
              <div style={{ fontSize: 9, fontFamily: 'var(--wf-mono)', opacity: 0.5, marginBottom: 6 }}>[2] retention d1/d7/d30 ·  300ms</div>
              <RetentionGrid cols={8} rows={5} cellSize={22} />
            </div>
            <div style={{ flex: 1, fontSize: 12, lineHeight: 1.6 }}>
              D1 is <b>64%</b> on average<br/>
              D7 drops to <b>28%</b><br/>
              D30 settles at <b>11%</b><br/>
              <span style={{ opacity: 0.5 }}>cohort size: 12,847 installs</span>
            </div>
          </Box>

          {/* add cell affordance */}
          <div style={{ padding: 10, border: `1.5px dashed ${wf.ghost}`, textAlign: 'center', fontSize: 12, opacity: 0.6, display: 'flex', gap: 10, justifyContent: 'center' }}>
            <span>+ text</span>
            <span>+ chart</span>
            <span>+ NL query</span>
            <span>+ SQL</span>
            <span>+ filter</span>
          </div>
        </div>
      </div>

      <Note style={{ position: 'absolute', top: 60, right: 40, transform: 'rotate(2deg)', zIndex: 10 }}>
        analytics as a living doc — 
        <br/>share, comment, re-run
      </Note>
    </div>
  );
}

window.DirNotebook = DirNotebook;
