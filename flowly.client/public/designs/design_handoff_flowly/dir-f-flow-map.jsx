// Direction F — Spatial flow map. Events as a force-graph, not tiles.
// User journeys visible as paths; AI highlights anomalies on the map itself.

function DirFlowMap() {
  // Node positions (hand-placed for intentional layout)
  const nodes = [
    { id: 'open',     x: 90,  y: 340, label: 'app_open',        count: '12.8k', size: 38 },
    { id: 'signup',   x: 260, y: 220, label: 'account_created', count: '4.2k',  size: 30 },
    { id: 'import',   x: 260, y: 460, label: 'video_import',    count: '9.1k',  size: 34 },
    { id: 'edit',     x: 440, y: 420, label: 'edit_applied',    count: '7.4k',  size: 32 },
    { id: 'paywall',  x: 440, y: 220, label: 'paywall_viewed',  count: '3.2k',  size: 28, warn: true },
    { id: 'export',   x: 640, y: 420, label: 'export_completed', count: '5.1k', size: 30 },
    { id: 'trial',    x: 640, y: 200, label: 'trial_started',   count: '720',   size: 20 },
    { id: 'sub',      x: 820, y: 260, label: 'subscription',    count: '218',   size: 16, success: true },
    { id: 'abandon',  x: 820, y: 480, label: 'session_abandon', count: '2.8k',  size: 26, drop: true },
  ];
  const edges = [
    { a: 'open', b: 'signup',  w: 4, lbl: '33%' },
    { a: 'open', b: 'import',  w: 7, lbl: '71%' },
    { a: 'signup', b: 'paywall', w: 3, lbl: '76%' },
    { a: 'import', b: 'edit',  w: 6, lbl: '81%' },
    { a: 'edit', b: 'export',  w: 5, lbl: '69%' },
    { a: 'edit', b: 'paywall', w: 2, lbl: '14%' },
    { a: 'paywall', b: 'trial', w: 2, lbl: '22%', warn: true },
    { a: 'trial', b: 'sub',    w: 1, lbl: '30%', success: true },
    { a: 'export', b: 'abandon', w: 4, lbl: '55%', drop: true },
    { a: 'paywall', b: 'abandon', w: 3, lbl: '58%', drop: true },
  ];
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));

  const edgeColor = (e) => e.warn ? wf.accent : e.drop ? '#c44' : e.success ? wf.green : wf.line;

  return (
    <div style={{ width: 1200, height: 760, background: wf.paper, fontFamily: 'var(--wf-hand)', display: 'flex', flexDirection: 'column', border: `2px solid ${wf.line}` }}>
      {/* top bar */}
      <div style={{ height: 42, borderBottom: `1.5px solid ${wf.line}`, display: 'flex', alignItems: 'center', padding: '0 16px', gap: 14 }}>
        <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>≋ FLOWLY</div>
        <div style={{ display: 'flex', gap: 2, marginLeft: 16 }}>
          {['dashboard', 'flows', 'funnels', 'events'].map((t, i) => (
            <div key={t} style={{ fontSize: 12, padding: '4px 10px', background: i === 1 ? wf.ink : 'transparent', color: i === 1 ? wf.paper : wf.ink }}>{t}</div>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <Pill>clipmind ▾</Pill>
        <Pill>last 14d ▾</Pill>
        <Pill color={wf.accentSoft}>◈ all users</Pill>
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* map canvas */}
        <div style={{ flex: 1, position: 'relative', background: '#faf8f1', overflow: 'hidden' }}>
          {/* grid backdrop */}
          <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
            <defs>
              <pattern id="dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill={wf.line} opacity="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>

          {/* edges + nodes svg layer */}
          <svg width="100%" height="100%" viewBox="0 0 960 620" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill={wf.line} />
              </marker>
              <marker id="arrowAccent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill={wf.accent} />
              </marker>
              <marker id="arrowDrop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#c44" />
              </marker>
            </defs>

            {edges.map((e, i) => {
              const a = byId[e.a], b = byId[e.b];
              // curve
              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2 - 18;
              const marker = e.warn ? 'arrowAccent' : e.drop ? 'arrowDrop' : 'arrow';
              return (
                <g key={i}>
                  <path
                    d={`M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`}
                    stroke={edgeColor(e)}
                    strokeWidth={e.w}
                    fill="none"
                    opacity={0.55}
                    strokeDasharray={e.drop ? '6 4' : 'none'}
                    markerEnd={`url(#${marker})`}
                  />
                  <text x={mx} y={my - 4} textAnchor="middle" fontSize="11" fontFamily="var(--wf-mono)" fill={edgeColor(e)}>
                    {e.lbl}
                  </text>
                </g>
              );
            })}

            {nodes.map(n => (
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r={n.size} fill={n.success ? wf.greenSoft : n.warn ? wf.accentSoft : n.drop ? '#fad8d8' : '#fff'} stroke={n.success ? wf.green : n.warn ? wf.accent : n.drop ? '#c44' : wf.line} strokeWidth="1.8" />
                <text x={n.x} y={n.y + 2} textAnchor="middle" fontSize="11" fontFamily="var(--wf-mono)" fill={wf.line}>{n.count}</text>
                <text x={n.x} y={n.y + n.size + 14} textAnchor="middle" fontSize="11" fill={wf.line}>{n.label}</text>
              </g>
            ))}

            {/* AI annotation */}
            <g>
              <rect x="350" y="60" width="240" height="56" fill={wf.paper} stroke={wf.accent} strokeDasharray="3 3" strokeWidth="1.5" />
              <text x="362" y="80" fontSize="10" fontFamily="var(--wf-mono)" fill={wf.accent}>◈ AI · anomaly detected</text>
              <text x="362" y="96" fontSize="12" fill={wf.line}>paywall → trial is 22%</text>
              <text x="362" y="110" fontSize="11" fill={wf.line} opacity="0.7">down 38% vs last period</text>
              <path d="M 440 116 Q 440 140 440 180" stroke={wf.accent} strokeWidth="1.5" strokeDasharray="2 3" fill="none" markerEnd="url(#arrowAccent)" />
            </g>
          </svg>

          {/* floating controls */}
          <div style={{ position: 'absolute', top: 14, left: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Box style={{ padding: 4, display: 'flex', flexDirection: 'column', gap: 2 }} fill="#fff">
              <div style={{ fontSize: 11, padding: '2px 8px', textAlign: 'center' }}>+</div>
              <div style={{ fontSize: 11, padding: '2px 8px', textAlign: 'center', borderTop: `1px solid ${wf.ghost}` }}>−</div>
              <div style={{ fontSize: 11, padding: '2px 8px', textAlign: 'center', borderTop: `1px solid ${wf.ghost}` }}>◉</div>
            </Box>
          </div>

          <div style={{ position: 'absolute', bottom: 14, left: 14, display: 'flex', gap: 8, alignItems: 'center', fontSize: 11 }}>
            <Pill color="#fff">● normal</Pill>
            <Pill color={wf.accentSoft}>● anomaly</Pill>
            <Pill color="#fad8d8">● drop-off</Pill>
            <Pill color={wf.greenSoft}>● conversion</Pill>
          </div>

          <Note style={{ position: 'absolute', top: 140, right: 30, transform: 'rotate(3deg)' }}>
            drag nodes to rearrange<br/>
            hover for per-step details
          </Note>
        </div>

        {/* right panel — selected node */}
        <div style={{ width: 280, borderLeft: `1.5px solid ${wf.line}`, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1 }}>SELECTED NODE</div>
          <div>
            <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 16 }}>paywall_viewed</div>
            <div style={{ fontSize: 11, opacity: 0.6 }}>event · ClipMind</div>
          </div>
          <Box style={{ padding: 10 }} fill="#fff">
            <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, marginBottom: 4 }}>24H VOLUME</div>
            <div style={{ fontSize: 22, fontFamily: 'var(--wf-mono)' }}>3,214</div>
            <Sparkline width={220} height={36} />
          </Box>
          <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1 }}>TOP PROPERTIES</div>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {[['plan', 'pro_annual', '68%'], ['source', 'onboarding', '52%'], ['device', 'iphone_15', '41%'], ['locale', 'en-US', '38%']].map(([k, v, p]) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: '70px 1fr 40px', gap: 6, borderBottom: `1px dotted ${wf.ghost}`, padding: '2px 0' }}>
                <span style={{ opacity: 0.6 }}>{k}</span>
                <span>{v}</span>
                <span style={{ opacity: 0.6, textAlign: 'right' }}>{p}</span>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 10, fontFamily: 'var(--wf-mono)', opacity: 0.6, letterSpacing: 1, marginTop: 4 }}>NEXT EVENTS</div>
          <div style={{ fontFamily: 'var(--wf-mono)', fontSize: 11, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {[['trial_started', '22%'], ['session_abandon', '58%'], ['plan_compared', '12%'], ['back_pressed', '8%']].map(([e, p]) => (
              <div key={e} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', borderBottom: `1px dotted ${wf.ghost}` }}>
                <span>→ {e}</span>
                <span style={{ opacity: 0.7 }}>{p}</span>
              </div>
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <Btn small primary style={{ textAlign: 'center' }}>ask AI about this node ↗</Btn>
        </div>
      </div>
    </div>
  );
}

window.DirFlowMap = DirFlowMap;
