// Direction E — Dense command center / terminal-style data ops

function DirCommandCenter() {
  return (
    <div style={{ width: 1200, height: 760, background: wf.dark, color: wf.darkInk, fontFamily: 'var(--wf-mono)', display: 'flex', flexDirection: 'column', border: `2px solid ${wf.line}` }}>
      {/* terminal header */}
      <div style={{ padding: '6px 14px', borderBottom: `1px solid ${wf.darkInk}44`, display: 'flex', alignItems: 'center', gap: 14, fontSize: 11 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#febc2e' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840' }} />
        </div>
        <span>flowly ⎯ ops.terminal ⎯ clipmind · bulkmailer · emailextr</span>
        <div style={{ flex: 1 }} />
        <span style={{ color: '#6cc06c' }}>● connected</span>
        <span style={{ opacity: 0.5 }}>azure-eastus</span>
        <span style={{ opacity: 0.5 }}>18:42:11 UTC</span>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '180px 1fr 280px', gridTemplateRows: '1fr 1fr', gap: 1, background: `${wf.darkInk}22`, overflow: 'hidden' }}>
        {/* left nav */}
        <div style={{ gridRow: 'span 2', background: wf.dark, padding: 10, fontSize: 11, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ opacity: 0.5, letterSpacing: 1, marginBottom: 4 }}>NAMESPACES</div>
          {['▾ clipmind', '   · events', '   · funnels', '   · retention', '▸ bulkmailer', '▸ email_extr', '', '-- system --', '· ingestion', '· ai_service', '· mcp_server', '· worker_queue'].map((t, i) => (
            <div key={i} style={{ padding: '1px 4px', background: i === 1 ? '#2a4a2a' : 'transparent', color: i === 1 ? '#a8e5a8' : wf.darkInk }}>{t}</div>
          ))}
        </div>

        {/* top-center — live feed */}
        <div style={{ background: wf.dark, padding: 12, overflow: 'hidden' }}>
          <div style={{ fontSize: 10, opacity: 0.6, marginBottom: 8, letterSpacing: 1 }}>▸ STREAM /events/live --app=clipmind --tail</div>
          <div style={{ fontSize: 10, lineHeight: 1.5 }}>
            {[
              { t: '18:42:11.204', c: '#a8e5a8', e: 'export_completed', u: 'u_9f2a1b', meta: '{"format":"mp4","dur":128}' },
              { t: '18:42:09.872', c: '#7bb5ff', e: 'video_import', u: 'u_0c117d', meta: '{"size_mb":45,"codec":"h264"}' },
              { t: '18:42:08.441', c: '#7bb5ff', e: 'edit_applied', u: 'u_9f2a1b', meta: '{"tool":"crop"}' },
              { t: '18:42:07.112', c: '#ffc56e', e: 'paywall_viewed', u: 'u_7dd0ee', meta: '{"plan":"pro_annual"}' },
              { t: '18:42:05.998', c: '#a8e5a8', e: 'subscription_started', u: 'u_7dd0ee', meta: '{"plan":"pro_annual","price":49.99}' },
              { t: '18:42:04.221', c: '#7bb5ff', e: 'session_start', u: 'u_3ab812', meta: '{"os":"iOS18.4"}' },
              { t: '18:42:02.110', c: '#7bb5ff', e: 'video_import', u: 'u_5fab30', meta: '{"size_mb":12}' },
              { t: '18:42:00.554', c: '#ff8a6c', e: 'export_failed', u: 'u_8ddaac', meta: '{"err":"codec_missing"}' },
              { t: '18:41:58.190', c: '#7bb5ff', e: 'edit_applied', u: 'u_0c117d', meta: '{"tool":"transition"}' },
              { t: '18:41:56.771', c: '#a8e5a8', e: 'export_completed', u: 'u_0c117d', meta: '{"format":"mp4"}' },
              { t: '18:41:55.002', c: '#7bb5ff', e: 'video_import', u: 'u_3ab812', meta: '{"size_mb":89}' },
              { t: '18:41:53.331', c: '#ffc56e', e: 'paywall_dismissed', u: 'u_1100aa', meta: '{"after_s":3}' },
              { t: '18:41:50.119', c: '#7bb5ff', e: 'session_start', u: 'u_99ff22', meta: '{"os":"iOS18.3"}' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '90px 12px 150px 70px 1fr', gap: 8 }}>
                <span style={{ opacity: 0.55 }}>{r.t}</span>
                <span style={{ color: r.c }}>●</span>
                <span style={{ color: r.c }}>{r.e}</span>
                <span style={{ opacity: 0.7 }}>{r.u}</span>
                <span style={{ opacity: 0.5 }}>{r.meta}</span>
              </div>
            ))}
            <div style={{ marginTop: 4 }}><span style={{ color: '#a8e5a8' }}>▌</span> tailing… 1,204 events/min</div>
          </div>
        </div>

        {/* top-right — metrics column */}
        <div style={{ background: wf.dark, padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: 1 }}>▸ METRICS · 24h</div>
          {[
            { k: 'ingest_rate', v: '1,247/s', c: '#a8e5a8' },
            { k: 'p99_latency', v: '148ms', c: '#a8e5a8' },
            { k: 'queue_depth', v: '12', c: '#a8e5a8' },
            { k: 'rag_p95', v: '2.4s', c: '#ffc56e' },
            { k: 'errors_24h', v: '0.02%', c: '#a8e5a8' },
            { k: 'ai_cost_mtd', v: '$1.84', c: '#a8e5a8' },
          ].map(m => (
            <div key={m.k} style={{ fontSize: 11, display: 'flex', justifyContent: 'space-between', borderBottom: `1px dotted ${wf.darkInk}33`, paddingBottom: 3 }}>
              <span style={{ opacity: 0.7 }}>{m.k}</span>
              <span style={{ color: m.c }}>{m.v}</span>
            </div>
          ))}
          <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: 1, marginTop: 6 }}>▸ INGESTION</div>
          <svg width="100%" height="50" viewBox="0 0 240 50" preserveAspectRatio="none">
            <path d="M 0 40 L 20 35 L 40 38 L 60 32 L 80 30 L 100 33 L 120 28 L 140 22 L 160 25 L 180 18 L 200 20 L 220 15 L 240 18" stroke="#7bb5ff" strokeWidth="1.5" fill="none" />
          </svg>
        </div>

        {/* bottom-center — query / output */}
        <div style={{ background: wf.dark, padding: 12, borderTop: `1px solid ${wf.darkInk}22`, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: 1 }}>▸ NL QUERY</div>
          <div style={{ fontSize: 12, border: `1px solid ${wf.darkInk}44`, padding: 8, display: 'flex', gap: 8 }}>
            <span style={{ color: '#a8e5a8' }}>flowly$</span>
            <span>show me export_completed by hour, last 7d, grouped by platform</span>
            <span style={{ opacity: 0.5 }}>▌</span>
          </div>
          <div style={{ fontSize: 10, opacity: 0.55, display: 'flex', gap: 10 }}>
            <span>↳ compiled to SQL · 82ms</span>
            <span>↳ cache miss · embedding: 0.812</span>
            <span>↳ 168 rows · 340ms</span>
          </div>
          <svg width="100%" height="110" viewBox="0 0 500 110" preserveAspectRatio="none" style={{ marginTop: 4 }}>
            {Array.from({ length: 48 }).map((_, i) => {
              const iosH = 20 + Math.sin(i * 0.4) * 18 + Math.random() * 10;
              const macH = 12 + Math.cos(i * 0.3) * 10 + Math.random() * 6;
              return (
                <g key={i}>
                  <rect x={i * 10} y={90 - iosH} width="4" height={iosH} fill="#7bb5ff" />
                  <rect x={i * 10 + 5} y={90 - macH} width="4" height={macH} fill="#ffc56e" />
                </g>
              );
            })}
            <line x1="0" y1="90" x2="500" y2="90" stroke={wf.darkInk} strokeOpacity="0.3" />
          </svg>
          <div style={{ fontSize: 10, display: 'flex', gap: 14, opacity: 0.8 }}>
            <span><span style={{ color: '#7bb5ff' }}>■</span> iOS</span>
            <span><span style={{ color: '#ffc56e' }}>■</span> macOS</span>
          </div>
        </div>

        {/* bottom-right — system health */}
        <div style={{ background: wf.dark, padding: 12, borderTop: `1px solid ${wf.darkInk}22` }}>
          <div style={{ fontSize: 10, opacity: 0.6, letterSpacing: 1, marginBottom: 8 }}>▸ SERVICES</div>
          {[
            ['flowly-api', 'up', '#a8e5a8'],
            ['flowly-ingestion', 'up', '#a8e5a8'],
            ['flowly-ai', 'up', '#a8e5a8'],
            ['flowly-worker', 'up', '#a8e5a8'],
            ['flowly-mcp', 'up', '#a8e5a8'],
            ['timescale', 'up', '#a8e5a8'],
            ['redis', 'up', '#a8e5a8'],
            ['rabbitmq', 'warn', '#ffc56e'],
          ].map(([s, st, c]) => (
            <div key={s} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, padding: '3px 0', borderBottom: `1px dotted ${wf.darkInk}33` }}>
              <span>{s}</span>
              <span style={{ color: c }}>● {st}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

window.DirCommandCenter = DirCommandCenter;
