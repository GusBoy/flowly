// Direction G — Brutalist editorial. Newspaper grid, massive type, raw data.

function DirBrutalist() {
  return (
    <div style={{ width: 1200, height: 760, background: '#f4f1e8', fontFamily: 'Georgia, "Times New Roman", serif', display: 'flex', flexDirection: 'column', border: `3px solid ${wf.line}`, color: wf.line }}>
      {/* masthead */}
      <div style={{ padding: '14px 24px', borderBottom: `4px double ${wf.line}`, display: 'flex', alignItems: 'baseline', gap: 24 }}>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: 44, fontWeight: 900, letterSpacing: -1, lineHeight: 1 }}>FLOWLY</div>
        <div style={{ flex: 1, borderBottom: `1px solid ${wf.line}`, alignSelf: 'center', height: 1 }} />
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 2 }}>VOL. 4 · NO. 127</div>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 2 }}>APRIL 23, 2026</div>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 2 }}>THURSDAY EDITION</div>
      </div>

      {/* section nav */}
      <div style={{ padding: '6px 24px', borderBottom: `1px solid ${wf.line}`, display: 'flex', gap: 24, fontFamily: 'var(--wf-mono)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>
        {['Front Page', 'Funnels', 'Retention', 'Events', 'Users', 'Obituaries (Errors)', 'Classifieds (Alerts)'].map((s, i) => (
          <span key={s} style={{ fontWeight: i === 0 ? 700 : 400, borderBottom: i === 0 ? `2px solid ${wf.line}` : 'none', paddingBottom: 2 }}>{s}</span>
        ))}
      </div>

      {/* body grid */}
      <div style={{ flex: 1, padding: 24, display: 'grid', gridTemplateColumns: '3fr 4fr 3fr', gap: 24, overflow: 'hidden' }}>
        {/* left column — headline story */}
        <div style={{ borderRight: `1px solid ${wf.line}`, paddingRight: 24, display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase' }}>Top Story · AI Analysis</div>
          <div style={{ fontSize: 34, fontWeight: 900, lineHeight: 0.95, letterSpacing: -1 }}>Monday Onboarding Collapse Continues Into Third Week</div>
          <div style={{ fontSize: 13, fontStyle: 'italic', borderTop: `1px solid ${wf.line}`, borderBottom: `1px solid ${wf.line}`, padding: '6px 0' }}>
            48% of new installs fail to complete account creation — up from a 31% weekday baseline.
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.5, columnCount: 1, textAlign: 'justify', hyphens: 'auto' }}>
            <span style={{ fontSize: 44, float: 'left', lineHeight: 0.8, marginRight: 4, fontWeight: 900 }}>T</span>
            he pattern held again this week, as ClipMind — Flowly's
            largest dogfood app by volume — posted a fourth consecutive Monday drop. AI attribution points
            to a combination of App Store discovery spikes bringing in unqualified traffic, combined with a first-run
            prompt that times out under poor network conditions.
          </div>
          <div style={{ display: 'flex', gap: 8, fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', borderTop: `1px solid ${wf.line}`, paddingTop: 6 }}>
            <span>→ Full Analysis</span>
            <span style={{ opacity: 0.5 }}>·</span>
            <span>→ Similar Events</span>
          </div>
        </div>

        {/* center — masthead stats + ledger */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, overflow: 'hidden' }}>
          {/* giant numbers */}
          <div style={{ borderTop: `3px solid ${wf.line}`, borderBottom: `3px solid ${wf.line}`, padding: '10px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {[
              { n: '12,847', l: 'Daily Actives' },
              { n: '2.4M',   l: 'Events / 24h' },
              { n: '6.7%',   l: 'Paywall → Sub' },
            ].map(s => (
              <div key={s.l}>
                <div style={{ fontSize: 42, fontWeight: 900, lineHeight: 1, letterSpacing: -1, fontFamily: 'var(--wf-mono)' }}>{s.n}</div>
                <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', letterSpacing: 2, textTransform: 'uppercase', marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>

          {/* ledger — events by app */}
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 6 }}>The Ledger · Events by App (24h)</div>
            <table style={{ width: '100%', fontSize: 12, fontFamily: 'var(--wf-mono)', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${wf.line}` }}>
                  <th style={{ textAlign: 'left', padding: '4px 0' }}>App</th>
                  <th style={{ textAlign: 'right' }}>Events</th>
                  <th style={{ textAlign: 'right' }}>Users</th>
                  <th style={{ textAlign: 'right' }}>Δ</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['ClipMind',       '1.84M', '8,412', '+8.2%'],
                  ['Bulk Mailer Pro', '412k',  '2,810', '+1.1%'],
                  ['Email Extractor', '184k',  '1,625', '-3.4%'],
                ].map(r => (
                  <tr key={r[0]} style={{ borderBottom: `1px dotted ${wf.line}` }}>
                    <td style={{ padding: '5px 0', fontFamily: 'Georgia, serif', fontWeight: 700 }}>{r[0]}</td>
                    <td style={{ textAlign: 'right' }}>{r[1]}</td>
                    <td style={{ textAlign: 'right' }}>{r[2]}</td>
                    <td style={{ textAlign: 'right' }}>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* chart as a big block */}
          <div style={{ borderTop: `1px solid ${wf.line}`, paddingTop: 8 }}>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 4 }}>WAU · Fourteen-Day Trend</div>
            <svg width="100%" height="90" viewBox="0 0 400 90" preserveAspectRatio="none">
              {[38,42,41,45,47,46,49,52,48,51,54,53,56,58].map((v,i) => (
                <rect key={i} x={i * 28 + 4} y={90 - v * 1.3} width="22" height={v * 1.3} fill={wf.line} />
              ))}
            </svg>
          </div>
        </div>

        {/* right column — chat as letters to the editor + classifieds */}
        <div style={{ borderLeft: `1px solid ${wf.line}`, paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase' }}>Correspondence · Ask the Analyst</div>
          <div style={{ fontSize: 16, fontWeight: 900, lineHeight: 1.1, fontStyle: 'italic' }}>"Why are iPhone users converting at twice the rate of iPad?"</div>
          <div style={{ fontSize: 12, lineHeight: 1.5, textAlign: 'justify', hyphens: 'auto' }}>
            <b>AI replies:</b> Across 3,214 paywall views in the past fortnight, iPhone converted 8.4%
            while iPad settled at 3.6%. The gap narrows to 1.3× when filtering for sessions longer than
            ninety seconds — suggesting intent, not device, is the true variable.
          </div>
          <div style={{ borderTop: `1px solid ${wf.line}`, borderBottom: `1px solid ${wf.line}`, padding: '6px 0', fontFamily: 'var(--wf-mono)', fontSize: 11 }}>
            <div style={{ display: 'flex', gap: 4 }}><span>›</span><span>show me the segments table</span></div>
            <div style={{ display: 'flex', gap: 4, opacity: 0.4 }}><span>›</span><span>pin this answer</span></div>
          </div>

          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', marginTop: 6 }}>Classifieds · Alerts</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 11 }}>
            {[
              ['CRITICAL', 'RabbitMQ queue depth > 10k', 'ops'],
              ['WARN', 'ClipMind crash rate up 0.8%', 'mobile'],
              ['INFO', 'Weekly retention report is ready', 'analytics'],
            ].map(([lvl, text, tag]) => (
              <div key={text} style={{ borderLeft: `3px solid ${wf.line}`, paddingLeft: 8 }}>
                <span style={{ fontFamily: 'var(--wf-mono)', fontSize: 9, letterSpacing: 2, background: wf.line, color: '#f4f1e8', padding: '1px 6px', marginRight: 6 }}>{lvl}</span>
                <span>{text}</span>
                <div style={{ fontSize: 10, opacity: 0.6, fontStyle: 'italic', marginTop: 2 }}>filed under: {tag}</div>
              </div>
            ))}
          </div>

          <div style={{ flex: 1 }} />
          <div style={{ borderTop: `4px double ${wf.line}`, paddingTop: 6, fontFamily: 'var(--wf-mono)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between' }}>
            <span>⌘K · Ask</span>
            <span>Press ? for help</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DirDiorama() {
  // Isometric projection helper
  const iso = (x, y, z = 0) => ({ x: (x - y) * 0.866, y: (x + y) * 0.5 - z });
  const tile = (x, y, w, h, color, stroke = wf.line) => {
    const a = iso(x, y);
    const b = iso(x + w, y);
    const c = iso(x + w, y + h);
    const d = iso(x, y + h);
    return `M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y} L ${d.x} ${d.y} Z`;
  };
  const block = (cx, cy, w, d, h) => {
    const top = `M ${iso(cx, cy).x} ${iso(cx, cy).y} L ${iso(cx + w, cy).x} ${iso(cx + w, cy).y} L ${iso(cx + w, cy + d).x} ${iso(cx + w, cy + d).y - h} L ${iso(cx, cy + d).x} ${iso(cx, cy + d).y - h} Z`;
    // actually simpler: draw 3 faces
    return null;
  };

  return (
    <div style={{ width: 1200, height: 760, background: 'linear-gradient(180deg, #f3efe3 0%, #e8e2d0 100%)', fontFamily: 'var(--wf-hand)', display: 'flex', flexDirection: 'column', border: `2px solid ${wf.line}`, position: 'relative', overflow: 'hidden' }}>
      {/* top bar */}
      <div style={{ height: 44, borderBottom: `1.5px solid ${wf.line}`, display: 'flex', alignItems: 'center', padding: '0 16px', gap: 14, background: '#f8f5e9', zIndex: 2 }}>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>≋ FLOWLY · CITY</div>
        <Pill color={wf.accentSoft}>◈ 3 districts online</Pill>
        <div style={{ flex: 1 }} />
        <Pill>last 14d ▾</Pill>
        <Btn small>rotate view ↻</Btn>
      </div>

      <div style={{ flex: 1, position: 'relative' }}>
        {/* the diorama */}
        <svg viewBox="-500 -100 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
            </filter>
          </defs>

          {/* ground plane — grid of dots */}
          {Array.from({ length: 14 }).map((_, r) => (
            Array.from({ length: 14 }).map((_, c) => {
              const p = iso((c - 7) * 34, (r - 7) * 34);
              return <circle key={`${r}-${c}`} cx={p.x} cy={p.y + 40} r="1.2" fill={wf.line} opacity="0.25" />;
            })
          ))}

          {/* District 1: ClipMind tower (iOS) — tall because high volume */}
          <IsoBuilding x={-140} y={-80} w={80} d={80} h={140} fill={wf.blueSoft} label="ClipMind" sub="1.84M · iOS" labelColor={wf.blue} />

          {/* District 2: Bulk Mailer — medium */}
          <IsoBuilding x={-30} y={-40} w={70} d={70} h={90} fill={wf.accentSoft} label="Bulk Mailer" sub="412k · macOS" labelColor={wf.accent} />

          {/* District 3: Email Extractor — small */}
          <IsoBuilding x={80} y={10} w={60} d={60} h={55} fill={wf.greenSoft} label="Email Extractor" sub="184k · macOS" labelColor={wf.green} />

          {/* roads connecting them (funnels / flows) */}
          <path d={`M ${iso(-100, -40).x} ${iso(-100, -40).y} L ${iso(0, -5).x} ${iso(0, -5).y} L ${iso(110, 40).x} ${iso(110, 40).y}`}
            stroke={wf.line} strokeWidth="2" strokeDasharray="5 4" fill="none" opacity="0.5" />

          {/* AI character — robot figurine standing between districts */}
          <g transform={`translate(${iso(40, -120).x}, ${iso(40, -120).y - 20})`}>
            <circle cx="0" cy="22" rx="12" ry="3" fill="#000" opacity="0.12" />
            <rect x="-10" y="-10" width="20" height="22" fill={wf.paper} stroke={wf.line} strokeWidth="1.5" />
            <rect x="-8" y="-6" width="16" height="4" fill={wf.accent} />
            <circle cx="-4" cy="-4" r="1.2" fill={wf.paper} />
            <circle cx="4" cy="-4" r="1.2" fill={wf.paper} />
            <rect x="-8" y="-20" width="16" height="10" fill={wf.paper} stroke={wf.line} strokeWidth="1.5" />
            <line x1="0" y1="-22" x2="0" y2="-28" stroke={wf.line} strokeWidth="1.5" />
            <circle cx="0" cy="-30" r="2" fill={wf.accent} />
          </g>

          {/* speech bubble from AI */}
          <g transform={`translate(${iso(40, -120).x + 20}, ${iso(40, -120).y - 90})`}>
            <path d="M 0 0 L 200 0 L 200 58 L 30 58 L 18 72 L 20 58 L 0 58 Z" fill={wf.paper} stroke={wf.line} strokeWidth="1.5" />
            <text x="12" y="20" fontSize="12" fill={wf.line}>ClipMind paywall dropped</text>
            <text x="12" y="36" fontSize="12" fill={wf.line}>38% this week. Want to</text>
            <text x="12" y="52" fontSize="12" fill={wf.line} fontWeight="700">investigate? ▸</text>
          </g>

          {/* floating event pills — recent events drifting up from buildings */}
          {[
            { x: -100, y: -80, z: 160, t: 'export_completed', c: wf.blue },
            { x: -80,  y: -40, z: 180, t: 'video_import',     c: wf.blue },
            { x: 5,    y: -25, z: 115, t: 'campaign_created', c: wf.accent },
            { x: 110,  y: 30,  z: 80,  t: 'extraction_done',  c: wf.green },
            { x: -120, y: -60, z: 200, t: 'session_start',    c: wf.blue },
          ].map((e, i) => {
            const p = iso(e.x, e.y);
            return (
              <g key={i} transform={`translate(${p.x}, ${p.y - e.z})`}>
                <rect x="-40" y="-10" width="80" height="18" rx="9" fill={wf.paper} stroke={e.c} strokeWidth="1.2" />
                <text x="0" y="3" textAnchor="middle" fontSize="10" fontFamily="var(--wf-mono)" fill={e.c}>{e.t}</text>
                <line x1="0" y1="8" x2="0" y2="16" stroke={e.c} strokeDasharray="2 2" opacity="0.5" />
              </g>
            );
          })}

          {/* sun-like live indicator */}
          <g transform="translate(320, -40)">
            <circle cx="0" cy="0" r="30" fill={wf.yellowSoft} stroke={wf.line} strokeWidth="1.5" />
            <text x="0" y="-4" textAnchor="middle" fontSize="10" fontFamily="var(--wf-mono)" fill={wf.line}>LIVE</text>
            <text x="0" y="10" textAnchor="middle" fontSize="14" fontFamily="var(--wf-mono)" fontWeight="700" fill={wf.line}>1,204/s</text>
          </g>

          {/* little user figures walking */}
          {[
            { x: -40, y: 20 },
            { x: 40, y: 60 },
            { x: 0, y: 90 },
            { x: -90, y: 40 },
            { x: 100, y: 80 },
          ].map((u, i) => {
            const p = iso(u.x, u.y);
            return (
              <g key={i} transform={`translate(${p.x}, ${p.y})`}>
                <circle cx="0" cy="-8" r="3" fill={wf.line} />
                <rect x="-2.5" y="-5" width="5" height="8" fill={wf.line} />
                <circle cx="0" cy="2" r="3" fill={wf.line} opacity="0.12" />
              </g>
            );
          })}
        </svg>

        {/* HUD — top left metrics */}
        <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Box style={{ padding: 10, minWidth: 160 }} fill="#fff">
            <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6 }}>TOTAL POPULATION</div>
            <div style={{ fontSize: 26, fontFamily: 'var(--wf-mono)' }}>48,210</div>
            <div style={{ fontSize: 11, opacity: 0.6 }}>+3.1% WoW</div>
          </Box>
          <Box style={{ padding: 10 }} fill="#fff">
            <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6 }}>WEATHER</div>
            <div style={{ fontSize: 13 }}>☀ All systems sunny</div>
            <div style={{ fontSize: 11, opacity: 0.6 }}>1 warning in Mailer district</div>
          </Box>
        </div>

        {/* HUD — bottom right controls */}
        <div style={{ position: 'absolute', bottom: 16, right: 16, display: 'flex', gap: 8 }}>
          <Btn small dashed>+ new district</Btn>
          <Btn small>events ↗</Btn>
          <Btn small primary>ask the mayor 🤖</Btn>
        </div>

        <Note style={{ position: 'absolute', top: 60, right: 30, transform: 'rotate(4deg)' }}>
          buildings grow with event volume<br/>
          zoom in to enter a district
        </Note>
      </div>
    </div>
  );
}

function IsoBuilding({ x, y, w, d, h, fill, label, sub, labelColor }) {
  // manual iso projection
  const iso = (px, py) => ({ x: (px - py) * 0.866, y: (px + py) * 0.5 });
  const bl = iso(x, y + d);
  const br = iso(x + w, y + d);
  const bf = iso(x, y);
  const brf = iso(x + w, y);
  // top face (at height h)
  const tl = { x: bl.x, y: bl.y - h };
  const tr = { x: br.x, y: br.y - h };
  const tf = { x: bf.x, y: bf.y - h };
  const trf = { x: brf.x, y: brf.y - h };

  return (
    <g>
      {/* right face */}
      <path d={`M ${br.x} ${br.y} L ${brf.x} ${brf.y} L ${trf.x} ${trf.y} L ${tr.x} ${tr.y} Z`} fill={fill} stroke={wf.line} strokeWidth="1.5" />
      {/* left face */}
      <path d={`M ${br.x} ${br.y} L ${bl.x} ${bl.y} L ${tl.x} ${tl.y} L ${tr.x} ${tr.y} Z`} fill={fill} stroke={wf.line} strokeWidth="1.5" opacity="0.82" />
      {/* top */}
      <path d={`M ${tl.x} ${tl.y} L ${tf.x} ${tf.y} L ${trf.x} ${trf.y} L ${tr.x} ${tr.y} Z`} fill="#fff" stroke={wf.line} strokeWidth="1.5" />
      {/* windows suggestion */}
      {Array.from({ length: Math.floor(h / 20) }).map((_, i) => (
        <line key={i} x1={br.x} y1={br.y - 8 - i * 18} x2={bl.x} y2={bl.y - 8 - i * 18} stroke={wf.line} strokeWidth="0.5" opacity="0.35" />
      ))}
      {/* label floating above */}
      <text x={(tl.x + tr.x) / 2} y={tl.y - 16} textAnchor="middle" fontSize="13" fontWeight="700" fill={labelColor || wf.line}>{label}</text>
      <text x={(tl.x + tr.x) / 2} y={tl.y - 4} textAnchor="middle" fontSize="10" fontFamily="var(--wf-mono)" fill={wf.line} opacity="0.7">{sub}</text>
    </g>
  );
}

window.DirBrutalist = DirBrutalist;
window.DirDiorama = DirDiorama;
