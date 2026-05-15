// All-newspaper edition: 6 variations of the Flowly dashboard in newspaper/press aesthetic

function NewsBase({ masthead, edition, children, bg = '#f4f1e8', ink = '#1a1a1a' }) {
  return (
    <div style={{ width: 1200, height: 760, background: bg, fontFamily: 'Georgia, "Times New Roman", serif', display: 'flex', flexDirection: 'column', border: `3px solid ${ink}`, color: ink, overflow: 'hidden' }}>
      <div style={{ padding: '14px 24px', borderBottom: `4px double ${ink}`, display: 'flex', alignItems: 'baseline', gap: 20 }}>
        <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: -1, lineHeight: 1, fontStyle: masthead.italic ? 'italic' : 'normal' }}>{masthead.name}</div>
        <div style={{ flex: 1, borderBottom: `1px solid ${ink}`, alignSelf: 'center', height: 1 }} />
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 2 }}>{edition}</div>
      </div>
      {children}
    </div>
  );
}

// 1 — The Front Page (full newspaper feel)
function NewsFront() {
  const ink = '#1a1a1a';
  return (
    <NewsBase masthead={{ name: 'FLOWLY' }} edition="VOL.4 · №127 · APR 23 · THURSDAY">
      <div style={{ padding: '6px 24px', borderBottom: `1px solid ${ink}`, display: 'flex', gap: 24, fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>
        {['Front Page', 'Funnels', 'Retention', 'Events', 'Obituaries', 'Classifieds'].map((s, i) => (
          <span key={s} style={{ fontWeight: i === 0 ? 700 : 400, borderBottom: i === 0 ? `2px solid ${ink}` : 'none', paddingBottom: 2 }}>{s}</span>
        ))}
      </div>
      <div style={{ flex: 1, padding: 24, display: 'grid', gridTemplateColumns: '3fr 4fr 3fr', gap: 24, overflow: 'hidden' }}>
        <div style={{ borderRight: `1px solid ${ink}`, paddingRight: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase' }}>Top Story · AI Analysis</div>
          <div style={{ fontSize: 34, fontWeight: 900, lineHeight: 0.95, letterSpacing: -1 }}>Monday Onboarding Collapse Continues Into Third Week</div>
          <div style={{ fontSize: 13, fontStyle: 'italic', borderTop: `1px solid ${ink}`, borderBottom: `1px solid ${ink}`, padding: '6px 0' }}>48% of new installs fail to complete account creation — up from a 31% weekday baseline.</div>
          <div style={{ fontSize: 13, lineHeight: 1.5, textAlign: 'justify', hyphens: 'auto' }}>
            <span style={{ fontSize: 44, float: 'left', lineHeight: 0.8, marginRight: 4, fontWeight: 900 }}>T</span>
            he pattern held again this week, as ClipMind — Flowly's largest dogfood app by volume — posted a fourth consecutive Monday drop. AI attribution points to a combination of App Store discovery spikes bringing in unqualified traffic, combined with a first-run prompt that times out under poor network conditions.
          </div>
          <div style={{ display: 'flex', gap: 8, fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', borderTop: `1px solid ${ink}`, paddingTop: 6 }}>
            <span>→ Full Analysis</span><span style={{ opacity: 0.5 }}>·</span><span>→ Similar Events</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, overflow: 'hidden' }}>
          <div style={{ borderTop: `3px solid ${ink}`, borderBottom: `3px solid ${ink}`, padding: '10px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {[{n:'12,847',l:'Daily Actives'},{n:'2.4M',l:'Events / 24h'},{n:'6.7%',l:'Paywall → Sub'}].map(s => (
              <div key={s.l}>
                <div style={{ fontSize: 42, fontWeight: 900, lineHeight: 1, letterSpacing: -1, fontFamily: 'var(--wf-mono)' }}>{s.n}</div>
                <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', letterSpacing: 2, textTransform: 'uppercase', marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 6 }}>The Ledger · 24h</div>
            <table style={{ width: '100%', fontSize: 12, fontFamily: 'var(--wf-mono)', borderCollapse: 'collapse' }}>
              <thead><tr style={{ borderBottom: `2px solid ${ink}` }}><th style={{ textAlign: 'left', padding: '4px 0' }}>App</th><th style={{ textAlign: 'right' }}>Events</th><th style={{ textAlign: 'right' }}>Users</th><th style={{ textAlign: 'right' }}>Δ</th></tr></thead>
              <tbody>
                {[['ClipMind','1.84M','8,412','+8.2%'],['Bulk Mailer Pro','412k','2,810','+1.1%'],['Email Extractor','184k','1,625','-3.4%']].map(r => (
                  <tr key={r[0]} style={{ borderBottom: `1px dotted ${ink}` }}>
                    <td style={{ padding: '5px 0', fontFamily: 'Georgia, serif', fontWeight: 700 }}>{r[0]}</td>
                    <td style={{ textAlign: 'right' }}>{r[1]}</td><td style={{ textAlign: 'right' }}>{r[2]}</td><td style={{ textAlign: 'right' }}>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ borderTop: `1px solid ${ink}`, paddingTop: 8 }}>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 4 }}>WAU · 14-Day</div>
            <svg width="100%" height="80" viewBox="0 0 400 80" preserveAspectRatio="none">
              {[38,42,41,45,47,46,49,52,48,51,54,53,56,58].map((v,i) => <rect key={i} x={i * 28 + 4} y={80 - v * 1.2} width="22" height={v * 1.2} fill={ink} />)}
            </svg>
          </div>
        </div>
        <div style={{ borderLeft: `1px solid ${ink}`, paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase' }}>Ask the Analyst</div>
          <div style={{ fontSize: 16, fontWeight: 900, lineHeight: 1.1, fontStyle: 'italic' }}>"Why iPhone converts 2.3× iPad?"</div>
          <div style={{ fontSize: 12, lineHeight: 1.5, textAlign: 'justify' }}><b>AI replies:</b> Of 3,214 paywall views this fortnight, iPhone hit 8.4%, iPad 3.6%. Filter sessions &gt; 90s and the gap narrows to 1.3× — intent, not device.</div>
          <div style={{ borderTop: `1px solid ${ink}`, borderBottom: `1px solid ${ink}`, padding: '6px 0', fontFamily: 'var(--wf-mono)', fontSize: 11 }}>
            <div>› show segments table</div><div style={{ opacity: 0.4 }}>› pin this answer</div>
          </div>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', marginTop: 6 }}>Classifieds</div>
          {[['CRITICAL','RabbitMQ queue > 10k'],['WARN','ClipMind crash up 0.8%'],['INFO','Weekly report is ready']].map(([l,t]) => (
            <div key={t} style={{ borderLeft: `3px solid ${ink}`, paddingLeft: 8, fontSize: 11 }}>
              <span style={{ fontFamily: 'var(--wf-mono)', fontSize: 9, letterSpacing: 2, background: ink, color: '#f4f1e8', padding: '1px 6px', marginRight: 6 }}>{l}</span>{t}
            </div>
          ))}
          <div style={{ flex: 1 }} />
          <div style={{ borderTop: `4px double ${ink}`, paddingTop: 6, fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 2 }}>⌘K · ASK</div>
        </div>
      </div>
    </NewsBase>
  );
}

// 2 — Funnels Section / data-heavy tabloid
function NewsFunnels() {
  const ink = '#1a1a1a', bg = '#f6f0dc';
  return (
    <NewsBase masthead={{ name: 'THE FUNNEL' }} edition="A FLOWLY SECTION · SPECIAL REPORT" bg={bg} ink={ink}>
      <div style={{ padding: '18px 24px', borderBottom: `2px solid ${ink}`, textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 4 }}>SPECIAL REPORT · ONBOARDING</div>
        <div style={{ fontSize: 58, fontWeight: 900, lineHeight: 0.95, letterSpacing: -2, marginTop: 4 }}>Where The 12,847 Go</div>
        <div style={{ fontSize: 13, fontStyle: 'italic', marginTop: 6 }}>Five steps. Four drop-offs. One very worried AI.</div>
      </div>
      <div style={{ flex: 1, padding: 24, display: 'grid', gridTemplateColumns: '5fr 3fr', gap: 24 }}>
        <div>
          <FunnelViz width={540} height={260} steps={[100, 74, 48, 32, 18]} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 1, marginTop: 6, borderTop: `1px solid ${ink}`, paddingTop: 6 }}>
            {['install','account','first_video','first_export','subscribed'].map(s => <div key={s} style={{ textAlign: 'center' }}>{s}</div>)}
          </div>
          <div style={{ marginTop: 20, borderTop: `3px solid ${ink}`, borderBottom: `3px solid ${ink}`, padding: '10px 0' }}>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3 }}>EDITOR'S NOTE</div>
            <div style={{ fontSize: 15, lineHeight: 1.5, marginTop: 4 }}>
              The steepest cliff — <b>first_video → first_export (a 33% loss)</b> — is where we recommend readers spend their attention. Users who export within their first session are 3.8× more likely to subscribe.
            </div>
          </div>
        </div>
        <div style={{ borderLeft: `1px solid ${ink}`, paddingLeft: 24 }}>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, marginBottom: 8 }}>FRONT-PAGE NUMBERS</div>
          {[
            { k: 'overall conversion', v: '18%', d: '-2.1pp WoW' },
            { k: 'median time to convert', v: '4d 12h', d: '+30min' },
            { k: 'biggest drop', v: '33pp', d: 'step 3 → 4' },
            { k: 'cohort size', v: '12,847', d: '14-day window' },
          ].map(s => (
            <div key={s.k} style={{ padding: '10px 0', borderBottom: `1px dotted ${ink}` }}>
              <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.7 }}>{s.k}</div>
              <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 1, fontFamily: 'var(--wf-mono)' }}>{s.v}</div>
              <div style={{ fontSize: 11, fontStyle: 'italic', opacity: 0.7 }}>{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </NewsBase>
  );
}

// 3 — Live Wire (breaking news / live feed)
function NewsLive() {
  const ink = '#1a1a1a';
  const events = [
    ['18:42:11', 'export_completed', 'ClipMind', 'u_9f2a'],
    ['18:42:09', 'video_import', 'ClipMind', 'u_0c11'],
    ['18:42:08', 'campaign_created', 'Bulk Mailer', 'u_4b8e'],
    ['18:42:07', 'paywall_viewed', 'ClipMind', 'u_7dd0'],
    ['18:42:05', 'subscription_started', 'ClipMind', 'u_7dd0'],
    ['18:42:04', 'extraction_started', 'Email Extr.', 'u_1122'],
    ['18:42:02', 'email_sent', 'Bulk Mailer', 'u_4b8e'],
    ['18:42:00', 'video_import', 'ClipMind', 'u_5fab'],
    ['18:41:58', 'export_failed', 'ClipMind', 'u_8dda'],
    ['18:41:56', 'session_start', 'ClipMind', 'u_3ab8'],
    ['18:41:55', 'edit_applied', 'ClipMind', 'u_0c11'],
    ['18:41:53', 'paywall_dismissed', 'ClipMind', 'u_1100'],
  ];
  return (
    <NewsBase masthead={{ name: 'THE LIVE WIRE' }} edition="WIRE SERVICE · 1,204 DISPATCHES / MINUTE">
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: 0, overflow: 'hidden' }}>
        <div style={{ padding: 20, borderRight: `1px solid ${ink}` }}>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3 }}>FILING RATE · 60s</div>
          <div style={{ fontSize: 64, fontFamily: 'var(--wf-mono)', fontWeight: 700, lineHeight: 1, letterSpacing: -2 }}>1,204</div>
          <div style={{ fontSize: 12, fontStyle: 'italic' }}>events/min across 3 bureaus</div>
          <Sparkline width={240} height={60} />
          <div style={{ borderTop: `1px solid ${ink}`, marginTop: 14, paddingTop: 10 }}>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3 }}>BUREAUS</div>
            {[['ClipMind','● LIVE'],['Bulk Mailer','● LIVE'],['Email Extr.','● LIVE']].map(([n,s]) => (
              <div key={n} style={{ fontSize: 13, display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: `1px dotted ${ink}`, fontFamily: 'Georgia, serif' }}>
                <b>{n}</b><span style={{ fontFamily: 'var(--wf-mono)', fontSize: 10 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ padding: 20, overflow: 'hidden', borderRight: `1px solid ${ink}` }}>
          <div style={{ borderBottom: `3px solid ${ink}`, paddingBottom: 6, marginBottom: 10 }}>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3 }}>WIRE FEED · UNEDITED</div>
            <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1, marginTop: 2 }}>Today's Dispatches</div>
          </div>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 12 }}>
            {events.map((r, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '70px 1fr 100px 60px', gap: 10, padding: '5px 0', borderBottom: i === 0 ? `2px solid ${ink}` : `1px dotted ${ink}` }}>
                <span style={{ opacity: 0.6 }}>{r[0]}</span>
                <span style={{ fontWeight: i === 0 ? 700 : 400 }}>{r[1]}</span>
                <span style={{ fontStyle: 'italic', opacity: 0.8 }}>{r[2]}</span>
                <span style={{ opacity: 0.6 }}>{r[3]}</span>
              </div>
            ))}
            <div style={{ marginTop: 6, fontStyle: 'italic', opacity: 0.6 }}>▌ tailing…</div>
          </div>
        </div>
        <div style={{ padding: 20 }}>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3 }}>STOP PRESS</div>
          <div style={{ fontSize: 18, fontWeight: 900, lineHeight: 1.1, marginTop: 6, borderTop: `2px solid ${ink}`, borderBottom: `2px solid ${ink}`, padding: '8px 0' }}>EXPORT_FAILED spike on ClipMind — 8 in last 2min</div>
          <div style={{ fontSize: 12, marginTop: 10, lineHeight: 1.5 }}>AI triage suggests a codec-missing error in v3.2.1. Dev build rollback recommended.</div>
          <div style={{ marginTop: 10, padding: 8, background: ink, color: '#f4f1e8', fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 2 }}>→ INVESTIGATE</div>
        </div>
      </div>
    </NewsBase>
  );
}

// 4 — Retention Weekly (opinion / editorial)
function NewsRetention() {
  const ink = '#1a1a1a';
  return (
    <NewsBase masthead={{ name: 'RETENTION', italic: true }} edition="WEEKLY · COHORT EDITION" bg="#f0ebda">
      <div style={{ flex: 1, padding: 24, display: 'grid', gridTemplateColumns: '4fr 3fr', gap: 28, overflow: 'hidden' }}>
        <div>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3 }}>COHORT HEATMAP · LAST 8 WEEKS</div>
          <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 0.95, letterSpacing: -1, marginTop: 4 }}>They Come, They Stay, They Don't</div>
          <div style={{ fontSize: 13, fontStyle: 'italic', margin: '8px 0 16px' }}>A cohort analysis in one page — the map and the argument.</div>
          <div style={{ border: `2px solid ${ink}`, padding: 18, background: '#fff' }}>
            <RetentionGrid cols={9} rows={8} cellSize={30} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: 'var(--wf-mono)', fontSize: 10 }}>
              <span>D0</span><span>D1</span><span>D3</span><span>D7</span><span>D14</span><span>D21</span><span>D30</span><span>D60</span><span>D90</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 14 }}>
            {[['D1','64%'],['D7','28%'],['D30','11%'],['D90','4%']].map(([k,v]) => (
              <div key={k} style={{ borderTop: `3px solid ${ink}`, paddingTop: 6 }}>
                <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 2 }}>{k}</div>
                <div style={{ fontSize: 30, fontWeight: 900, lineHeight: 1, fontFamily: 'var(--wf-mono)' }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderLeft: `1px solid ${ink}`, paddingLeft: 24 }}>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3 }}>OPINION · THE AI COLUMN</div>
          <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.1, margin: '6px 0' }}>"Your D7 is fine. Your D30 tells the real story."</div>
          <div style={{ fontSize: 13, lineHeight: 1.6, textAlign: 'justify' }}>
            <span style={{ fontSize: 36, float: 'left', lineHeight: 0.8, marginRight: 4, fontWeight: 900 }}>C</span>
            ohorts from the first week of March retain at 12% by D30. That's two points below the Q4 average, and five below the benchmark I'd expect from an app with ClipMind's session length. The usual suspects — onboarding friction, paywall timing — don't explain it.
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.6, marginTop: 10, textAlign: 'justify' }}>
            What does: a <b>shift in acquisition source</b>. ASO-driven installs have ballooned 40% this month, and they retain at half the rate of organic referrals.
          </div>
          <div style={{ marginTop: 14, fontFamily: 'var(--wf-mono)', fontSize: 11, fontStyle: 'italic' }}>— The AI Analyst, filed 18:42</div>
          <div style={{ borderTop: `2px solid ${ink}`, marginTop: 14, paddingTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Pill style={{ background: '#fff', fontFamily: 'Georgia, serif' }}>→ drill into ASO cohort</Pill>
            <Pill style={{ background: '#fff', fontFamily: 'Georgia, serif' }}>→ compare to organic</Pill>
          </div>
        </div>
      </div>
    </NewsBase>
  );
}

// 5 — The Conversation (chat as interview / Q&A column)
function NewsChat() {
  const ink = '#1a1a1a';
  const exchanges = [
    { q: 'Why are users dropping off the ClipMind paywall?', a: 'Of 3,214 paywall views over the past fortnight, only 218 converted — 6.7%. The steepest drop is between plan_viewed and trial_started (68% loss).' },
    { q: 'Is it worse on iPad?', a: 'Yes, considerably. iPhone converts at 8.4%, iPad at 3.6%. But filter for sessions over 90 seconds and the gap narrows to 1.3× — the problem is intent, not hardware.' },
    { q: 'Show me that as a chart.', a: '[chart attached: paywall_funnel_iphone_vs_ipad.json · pin to dashboard →]' },
  ];
  return (
    <NewsBase masthead={{ name: 'THE CONVERSATION' }} edition="Q&A COLUMN · AI-IN-RESIDENCE" bg="#f5eedc">
      <div style={{ flex: 1, padding: '24px 60px', display: 'flex', flexDirection: 'column', gap: 18, overflow: 'hidden' }}>
        <div>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 3 }}>INTERVIEW · GUS WITH THE ANALYST</div>
          <div style={{ fontSize: 42, fontWeight: 900, lineHeight: 0.95, letterSpacing: -1, marginTop: 4 }}>"Tell me what happened to Monday."</div>
          <div style={{ fontSize: 13, fontStyle: 'italic', marginTop: 6, borderBottom: `2px solid ${ink}`, paddingBottom: 10 }}>A conversation with the AI analyst, conducted in the margins of the dashboard. Edited for clarity.</div>
        </div>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, overflow: 'hidden' }}>
          <div style={{ columns: 1, fontSize: 13, lineHeight: 1.7 }}>
            {exchanges.map((e, i) => (
              <div key={i} style={{ marginBottom: 18 }}>
                <div><b style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>GUS:</b> {e.q}</div>
                <div style={{ marginTop: 4 }}><b style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>AI:</b> <span style={{ fontStyle: e.a.startsWith('[') ? 'italic' : 'normal', opacity: e.a.startsWith('[') ? 0.7 : 1 }}>{e.a}</span></div>
              </div>
            ))}
            <div style={{ borderTop: `1px solid ${ink}`, paddingTop: 10, fontFamily: 'var(--wf-mono)', fontSize: 12 }}>
              GUS: ▌<span style={{ opacity: 0.4 }}>_</span>
            </div>
          </div>
          <div>
            <div style={{ background: ink, color: '#f5eedc', padding: 20, marginBottom: 16 }}>
              <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, opacity: 0.7 }}>PULLED QUOTE</div>
              <div style={{ fontSize: 26, fontWeight: 900, lineHeight: 1.15, fontStyle: 'italic', marginTop: 6 }}>"The problem is intent, not hardware."</div>
            </div>
            <div style={{ border: `2px solid ${ink}`, background: '#fff', padding: 14 }}>
              <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3 }}>EXHIBIT · PAYWALL BY DEVICE</div>
              <div style={{ display: 'flex', gap: 20, marginTop: 12 }}>
                <div>
                  <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10 }}>IPHONE</div>
                  <div style={{ fontSize: 32, fontFamily: 'var(--wf-mono)', fontWeight: 700 }}>8.4%</div>
                  <Sparkline width={140} height={30} points={[5,6,7,6,8,9,8,9,10,8,9,8]} />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10 }}>IPAD</div>
                  <div style={{ fontSize: 32, fontFamily: 'var(--wf-mono)', fontWeight: 700 }}>3.6%</div>
                  <Sparkline width={140} height={30} points={[4,3,4,3,5,4,3,4,3,3,4,3]} />
                </div>
              </div>
            </div>
            <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Pill style={{ background: '#fff' }}>→ follow up</Pill>
              <Pill style={{ background: '#fff' }}>→ pin exhibit</Pill>
              <Pill style={{ background: '#fff' }}>→ file as alert</Pill>
            </div>
          </div>
        </div>
      </div>
    </NewsBase>
  );
}

// 6 — The Almanac (NL → widget generator as a classifieds/forms page)
function NewsAlmanac() {
  const ink = '#1a1a1a';
  return (
    <NewsBase masthead={{ name: 'THE ALMANAC' }} edition="CLASSIFIEDS · WIDGETS BY REQUEST" bg="#f4eedb">
      <div style={{ flex: 1, padding: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, overflow: 'hidden' }}>
        <div style={{ borderRight: `1px solid ${ink}`, paddingRight: 24 }}>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3 }}>FORM №3 · PLACE A WIDGET</div>
          <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 0.95, letterSpacing: -1, marginTop: 4 }}>Describe what you want, and we'll print it.</div>
          <div style={{ fontSize: 13, fontStyle: 'italic', marginTop: 8, borderBottom: `1px solid ${ink}`, paddingBottom: 14 }}>Filed with the AI typesetter. Runs in tomorrow morning's dashboard.</div>
          <div style={{ marginTop: 16 }}>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 2, marginBottom: 6 }}>QUERY</div>
            <div style={{ border: `2px solid ${ink}`, background: '#fff', padding: 14, fontSize: 15, lineHeight: 1.5, fontStyle: 'italic', minHeight: 80 }}>
              retention by cohort for march, as a heatmap, grouped by acquisition source
            </div>
          </div>
          <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[['RANGE','march 2026'],['TYPE','heatmap'],['GROUP BY','acq_source'],['APPS','clipmind']].map(([k,v]) => (
              <div key={k} style={{ borderBottom: `1px dotted ${ink}`, paddingBottom: 4 }}>
                <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 9, letterSpacing: 2 }}>{k}</div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, padding: '10px 14px', background: ink, color: '#f4eedb', fontFamily: 'var(--wf-mono)', fontSize: 12, letterSpacing: 2, display: 'inline-block' }}>↵ PLACE ORDER</div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3 }}>PROOF · TOMORROW'S PRINT</div>
          <div style={{ fontSize: 22, fontWeight: 900, marginTop: 4 }}>Retention · March cohorts</div>
          <div style={{ border: `2px solid ${ink}`, background: '#fff', padding: 16, marginTop: 10 }}>
            <RetentionGrid cols={8} rows={6} cellSize={28} />
          </div>
          <div style={{ marginTop: 14 }}>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3 }}>RECENT PLACEMENTS</div>
            {[
              ['weekly email bounce rate', '2d ago'],
              ['clipmind paywall by device', '5d ago'],
              ['session duration histogram', '1w ago'],
              ['export format mix', '2w ago'],
            ].map(([t, d]) => (
              <div key={t} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: `1px dotted ${ink}`, fontSize: 13 }}>
                <span style={{ fontStyle: 'italic' }}>{t}</span>
                <span style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, opacity: 0.6 }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </NewsBase>
  );
}

Object.assign(window, { NewsFront, NewsFunnels, NewsLive, NewsRetention, NewsChat, NewsAlmanac });
