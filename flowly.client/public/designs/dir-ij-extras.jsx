// Two more directions:
// I · Card deck — swipeable tactile cards (tarot-of-analytics)
// J · Zine  — riso-print zine aesthetic, cut-paper, big color blocks

function DirCardDeck() {
  const cards = [
    { title: 'Daily Actives', value: '12,847', sub: '+8.2% vs prev 14d', kind: 'kpi', tilt: -4, z: 5 },
    { title: 'The Paywall Paradox', value: '6.7%', sub: 'iPhone 2.3× iPad', kind: 'insight', tilt: 2, z: 4 },
    { title: 'Onboarding Funnel', value: '18%', sub: 'to subscribed', kind: 'chart', tilt: -1, z: 3 },
    { title: 'Retention D30', value: '11%', sub: 'cohort: march', kind: 'chart', tilt: 3, z: 2 },
  ];
  return (
    <div style={{ width: 1200, height: 760, background: '#f6f2e6', fontFamily: 'var(--wf-hand)', display: 'flex', flexDirection: 'column', border: `2px solid ${wf.line}` }}>
      <div style={{ height: 44, borderBottom: `1.5px solid ${wf.line}`, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 14 }}>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>≋ FLOWLY</div>
        <div style={{ flex: 1 }} />
        <Pill>14 cards in deck</Pill>
        <Pill color={wf.accentSoft}>◈ daily briefing</Pill>
        <Btn small>shuffle ↻</Btn>
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* center stage */}
        <div style={{ flex: 1, position: 'relative', display: 'grid', placeItems: 'center', background: 'radial-gradient(ellipse at center, #f0ead8 0%, #e5ddc5 100%)' }}>
          {/* stacked cards behind */}
          {[3, 2, 1].map(i => (
            <div key={i} style={{
              position: 'absolute',
              width: 320, height: 440,
              background: wf.paper,
              border: `1.5px solid ${wf.line}`,
              transform: `translate(${i * 6}px, ${i * 6}px) rotate(${i * 1.4}deg)`,
              boxShadow: '2px 2px 0 rgba(0,0,0,0.08)',
              opacity: 0.5 + (3 - i) * 0.1,
            }} />
          ))}

          {/* featured card */}
          <Box style={{
            width: 320, height: 440, padding: 24,
            display: 'flex', flexDirection: 'column',
            transform: 'rotate(-1deg)',
            boxShadow: '8px 10px 0 rgba(0,0,0,0.12)',
            position: 'relative', zIndex: 10,
          }} fill="#fff">
            <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', letterSpacing: 3, opacity: 0.6 }}>III · THE INSIGHT</div>
            <div style={{ fontSize: 32, fontWeight: 900, lineHeight: 1.1, marginTop: 6 }}>The Paywall Paradox</div>
            <div style={{ fontSize: 13, fontStyle: 'italic', opacity: 0.7, marginTop: 6, borderBottom: `1px dashed ${wf.ghost}`, paddingBottom: 10 }}>
              filed from ClipMind, last 14 days
            </div>
            <div style={{ fontSize: 72, fontFamily: 'var(--wf-mono)', fontWeight: 700, lineHeight: 1, margin: '18px 0', color: wf.accent }}>6.7%</div>
            <div style={{ fontSize: 14, lineHeight: 1.5 }}>
              3,214 viewed the paywall. 218 subscribed.<br/>
              <b>iPhone converts 2.3× higher</b> than iPad — but only on sessions &gt; 90s.
            </div>
            <div style={{ flex: 1 }} />
            <Sparkline width={260} height={40} fill={wf.accentSoft} color={wf.accent} />
            <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
              <Pill style={{ fontSize: 10 }}>#paywall</Pill>
              <Pill style={{ fontSize: 10 }}>#clipmind</Pill>
              <Pill style={{ fontSize: 10 }}>#anomaly</Pill>
            </div>
          </Box>

          {/* side peek cards */}
          <div style={{ position: 'absolute', left: 60, top: '50%', transform: 'translateY(-50%) rotate(-8deg)' }}>
            <Box style={{ width: 160, height: 220, padding: 12, display: 'flex', flexDirection: 'column' }} fill={wf.blueSoft}>
              <div style={{ fontSize: 9, fontFamily: 'var(--wf-mono)', letterSpacing: 2, opacity: 0.6 }}>II · THE NUMBER</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>Daily Actives</div>
              <div style={{ fontSize: 32, fontFamily: 'var(--wf-mono)', marginTop: 'auto' }}>12,847</div>
              <div style={{ fontSize: 10 }}>+8.2%</div>
            </Box>
          </div>
          <div style={{ position: 'absolute', right: 60, top: '50%', transform: 'translateY(-50%) rotate(6deg)' }}>
            <Box style={{ width: 160, height: 220, padding: 12, display: 'flex', flexDirection: 'column' }} fill={wf.greenSoft}>
              <div style={{ fontSize: 9, fontFamily: 'var(--wf-mono)', letterSpacing: 2, opacity: 0.6 }}>IV · THE TREND</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>Retention D30</div>
              <RetentionGrid cols={5} rows={3} cellSize={16} />
              <div style={{ fontSize: 28, fontFamily: 'var(--wf-mono)', marginTop: 'auto' }}>11%</div>
            </Box>
          </div>

          {/* nav */}
          <div style={{ position: 'absolute', bottom: 24, display: 'flex', gap: 10, alignItems: 'center' }}>
            <Btn small>← prev</Btn>
            <div style={{ display: 'flex', gap: 4 }}>
              {[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(i => (
                <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: i === 3 ? wf.accent : wf.line, opacity: i === 3 ? 1 : 0.25 }} />
              ))}
            </div>
            <Btn small primary>next →</Btn>
          </div>
        </div>

        {/* right rail: deck organizer */}
        <div style={{ width: 280, borderLeft: `1.5px solid ${wf.line}`, padding: 16, display: 'flex', flexDirection: 'column', gap: 10, background: wf.paper }}>
          <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1 }}>TODAY'S DECK</div>
          <div style={{ fontSize: 12 }}>Auto-generated every morning at 9am.<br/>AI picks 14 cards worth reading.</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10 }}>
            {['I · The Mood', 'II · The Number', 'III · The Insight', 'IV · The Trend', 'V · The Anomaly', 'VI · The Cohort', 'VII · The Funnel', 'VIII · Ask me'].map((t, i) => (
              <div key={t} style={{ padding: '6px 10px', fontSize: 12, border: `1px solid ${i === 2 ? wf.accent : wf.ghost}`, background: i === 2 ? wf.accentSoft : '#fff' }}>{t}</div>
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <Box style={{ padding: 10, fontSize: 11 }} fill={wf.yellowSoft}>
            <b>Save card →</b> pin to dashboard, share as image, or turn into alert
          </Box>
        </div>
      </div>
    </div>
  );
}

function DirZine() {
  // Big blocks of color, overlapping shapes, cut-paper risograph vibe
  return (
    <div style={{ width: 1200, height: 760, background: '#f5ecd6', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', border: `3px solid ${wf.line}`, position: 'relative', overflow: 'hidden', color: wf.line }}>
      {/* Torn-paper top strip */}
      <div style={{ position: 'relative', background: wf.accent, padding: '18px 28px', color: '#fff' }}>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 12, letterSpacing: 4, opacity: 0.9 }}>ISSUE №04 · SPRING 2026</div>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: 56, fontWeight: 900, lineHeight: 1, letterSpacing: -2, marginTop: 4 }}>FLOWLY<span style={{ fontStyle: 'italic', fontWeight: 400 }}>·zine</span></div>
        {/* Torn edge */}
        <svg style={{ position: 'absolute', bottom: -12, left: 0, right: 0, width: '100%', height: 14 }} viewBox="0 0 1200 14" preserveAspectRatio="none">
          <path d="M 0 0 L 40 10 L 80 3 L 120 12 L 160 4 L 200 11 L 240 2 L 280 13 L 320 5 L 360 10 L 400 2 L 440 12 L 480 4 L 520 11 L 560 3 L 600 13 L 640 5 L 680 10 L 720 2 L 760 12 L 800 4 L 840 11 L 880 3 L 920 13 L 960 5 L 1000 10 L 1040 2 L 1080 12 L 1120 4 L 1160 11 L 1200 3 L 1200 0 Z" fill={wf.accent} />
        </svg>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gridTemplateRows: 'repeat(4, 1fr)', gap: 0, padding: 24, position: 'relative' }}>
        {/* Headline block */}
        <div style={{ gridColumn: 'span 4', gridRow: 'span 2', position: 'relative', padding: '20px 24px' }}>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 3 }}>FEATURE · P.3</div>
          <div style={{ fontSize: 68, fontWeight: 900, lineHeight: 0.9, letterSpacing: -2, marginTop: 8 }}>
            where do<br/>your users<br/><span style={{ fontStyle: 'italic', color: wf.accent }}>go?</span>
          </div>
          <div style={{ fontSize: 14, fontStyle: 'italic', maxWidth: 420, marginTop: 14, lineHeight: 1.5 }}>
            A field guide to the 2.4 million events that passed through your three apps this week — annotated, illustrated, argued with.
          </div>
          {/* cut-paper circle */}
          <div style={{ position: 'absolute', right: -40, top: 40, width: 120, height: 120, borderRadius: '50%', background: wf.yellow, border: `2px solid ${wf.line}`, display: 'grid', placeItems: 'center', transform: 'rotate(-8deg)' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 11, fontFamily: 'var(--wf-mono)', letterSpacing: 2 }}>THIS WEEK</div>
              <div style={{ fontSize: 28, fontWeight: 900, lineHeight: 1 }}>2.4M</div>
              <div style={{ fontSize: 10 }}>events</div>
            </div>
          </div>
        </div>

        {/* Stat block — inverted */}
        <div style={{ gridColumn: 'span 2', gridRow: 'span 2', background: wf.line, color: '#f5ecd6', padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, opacity: 0.7 }}>DAU · LIVE</div>
          <div>
            <div style={{ fontSize: 56, fontFamily: 'var(--wf-mono)', fontWeight: 700, lineHeight: 1, letterSpacing: -2 }}>12,847</div>
            <div style={{ fontSize: 12, marginTop: 4, opacity: 0.8 }}>↑ 8.2% vs last fortnight</div>
          </div>
          <Sparkline width={220} height={40} color="#f5ecd6" />
        </div>

        {/* 3 app columns */}
        {[
          { name: 'CLIPMIND', color: wf.blue, bg: wf.blueSoft, stat: '1.84M', sub: 'ev · 24h', tag: 'iOS · editor' },
          { name: 'BULK MAILER', color: wf.accent, bg: wf.accentSoft, stat: '412k', sub: 'ev · 24h', tag: 'macOS · mail' },
          { name: 'EMAIL EXTR.', color: wf.green, bg: wf.greenSoft, stat: '184k', sub: 'ev · 24h', tag: 'macOS · util' },
        ].map((a, i) => (
          <div key={a.name} style={{ gridColumn: 'span 2', background: a.bg, border: `1.5px solid ${wf.line}`, borderRight: i === 2 ? `1.5px solid ${wf.line}` : 'none', padding: 14, position: 'relative', transform: `rotate(${(i - 1) * 0.4}deg)` }}>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 2, color: a.color }}>{a.tag}</div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 22, fontWeight: 900, marginTop: 2 }}>{a.name}</div>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 30, fontWeight: 700, marginTop: 10 }}>{a.stat}</div>
            <div style={{ fontSize: 11, opacity: 0.6 }}>{a.sub}</div>
            <BarChart width={180} height={40} bars={[40, 60, 35, 75, 55, 70, 80, 65]} color={a.color} />
          </div>
        ))}

        {/* AI quote — big pull quote */}
        <div style={{ gridColumn: 'span 4', background: wf.yellowSoft, border: `1.5px solid ${wf.line}`, padding: 18, position: 'relative', transform: 'rotate(-0.5deg)' }}>
          <div style={{ position: 'absolute', top: -10, left: 16, fontSize: 70, fontWeight: 900, lineHeight: 1, color: wf.accent, fontFamily: 'Georgia, serif' }}>“</div>
          <div style={{ fontSize: 18, fontStyle: 'italic', lineHeight: 1.4, marginLeft: 32, paddingTop: 4 }}>
            iPhone users convert at 8.4% on the paywall. iPad settles at 3.6%.<br/>
            The gap is about <b>intent</b>, not device — filter for sessions over 90s and it narrows to 1.3×.
          </div>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 2, marginTop: 10, marginLeft: 32 }}>— AI ANALYST · april 23</div>
        </div>
      </div>

      {/* Floating "ask" pen — fixed composer that looks like a rubber stamp */}
      <div style={{ position: 'absolute', bottom: 18, right: 18, border: `2px solid ${wf.line}`, background: '#fff', padding: '10px 16px', transform: 'rotate(-3deg)', boxShadow: '4px 4px 0 rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 2, color: wf.accent }}>ASK</span>
        <div style={{ width: 160, borderBottom: `1px dashed ${wf.line}`, fontSize: 13, fontStyle: 'italic', opacity: 0.5 }}>tell me a story about…</div>
      </div>

      <Note style={{ position: 'absolute', top: 110, left: 24, transform: 'rotate(-4deg)', zIndex: 5 }}>
        data that wants to be read,<br/>not just scanned
      </Note>
    </div>
  );
}

window.DirCardDeck = DirCardDeck;
window.DirZine = DirZine;
