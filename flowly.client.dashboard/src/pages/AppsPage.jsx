import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MCard, Tag, MBtn, M, BORDER_THIN, SHADOW_SM } from 'flowly_shell/design';
import { useApps } from '../api/dashboard';
import { listApps } from '../api/apps';
import AddAppModal from '../components/AddAppModal';
import TokenRevealModal from '../components/TokenRevealModal';

const APP_VISUALS = {
    clipmind:        { color: M.pink,   icon: '▶' },
    bulk_mailer:     { color: M.teal,   icon: '✉' },
    email_extractor: { color: M.yellow, icon: '⌖' },
};

const FALLBACK_COLORS = [M.pink, M.teal, M.yellow, M.lilac];

function visualFor(key) {
    if (APP_VISUALS[key]) return APP_VISUALS[key];
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    return { color: FALLBACK_COLORS[h % FALLBACK_COLORS.length], icon: '◆' };
}

const ROTATIONS = [-1, 0.8, -0.4, 0.6, -0.6, 0.3];

function formatCount(n) {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
    if (n >= 1_000) return `${Math.round(n / 1_000)}k`;
    return n.toLocaleString();
}

export default function AppsPage() {
    const { data: apps, error, loading } = useApps();
    const [showAdd, setShowAdd] = useState(false);
    const [reveal, setReveal] = useState(null);
    const [, setTick] = useState(0);

    if (loading) return <Tag bg={M.black} color={M.yellow}>LOADING…</Tag>;
    if (error) return <Tag bg={M.pink} color={M.cream}>ERROR · {String(error.message)}</Tag>;

    function onCreated(created) {
        setShowAdd(false);
        setReveal({ key: created.key, token: created.token });
    }

    return (
        <>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <h1 style={{ fontSize: 60, fontWeight: 900, letterSpacing: -2, lineHeight: 1, margin: 0 }}>
                    apps <span style={{ color: M.pink }}>·</span>{' '}
                    <span style={{ fontStyle: 'italic', opacity: 0.4 }}>your projects</span>
                </h1>
                <Tag bg={M.yellow} rot={2}>{apps.length} TOTAL</Tag>
                <div style={{ flex: 1 }} />
                <MBtn onClick={() => setShowAdd(true)} bg={M.black} color={M.yellow}>+ ADD APP</MBtn>
            </div>

            {apps.length === 0 ? (
                <MCard bg={M.cream} rot={-0.4} style={{ marginTop: 28, textAlign: 'center', padding: 40 }}>
                    <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900, opacity: 0.6 }}>
                        NO APPS YET
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 800, marginTop: 8, lineHeight: 1.3 }}>
                        Connect your first app to start receiving events.
                    </div>
                    <div style={{ marginTop: 18 }}>
                        <MBtn onClick={() => setShowAdd(true)} bg={M.pink} color={M.cream}>+ create app</MBtn>
                    </div>
                </MCard>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginTop: 26 }}>
                    {apps.map((a, i) => {
                        const visual = visualFor(a.key);
                        const max = Math.max(1, ...a.hourly48h);
                        return (
                            <Link
                                key={a.key}
                                to={`/dashboard/apps/${a.key}`}
                                style={{ textDecoration: 'none', color: 'inherit' }}
                            >
                                <MCard bg={M.cream} rot={ROTATIONS[i % ROTATIONS.length]}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div style={{ ...iconBox, background: visual.color }}>{visual.icon}</div>
                                        <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: -0.5 }}>{a.name}</div>
                                    </div>
                                    <div style={{ borderTop: `2.5px dashed ${M.black}`, marginTop: 14 }} />
                                    <div style={{ fontSize: 52, fontWeight: 900, lineHeight: 1, letterSpacing: -1.5, marginTop: 12 }}>
                                        {formatCount(a.eventsCount24h)}
                                    </div>
                                    <div style={{ fontSize: 11, letterSpacing: 2, fontWeight: 700, opacity: 0.6 }}>
                                        EVENTS · 24H
                                    </div>
                                    <div style={{ display: 'flex', gap: 16, marginTop: 14, fontSize: 13 }}>
                                        <Cell label="USERS" value={a.users.toLocaleString()} />
                                        <Cell label="WOW" value={`${a.deltaWowPct >= 0 ? '+' : '−'}${Math.abs(a.deltaWowPct)}%`}
                                              color={a.deltaWowPct >= 0 ? M.black : M.pink} />
                                    </div>
                                    <svg width="100%" height="60" viewBox="0 0 240 60" style={{ marginTop: 14 }}>
                                        {a.hourly48h.slice(0, 10).map((v, j) => {
                                            const h = (v / max) * 56;
                                            return (
                                                <rect
                                                    key={j} x={j * 24 + 4} y={60 - h} width="18" height={h}
                                                    fill={visual.color} stroke={M.black} strokeWidth="2"
                                                />
                                            );
                                        })}
                                    </svg>
                                </MCard>
                            </Link>
                        );
                    })}
                </div>
            )}

            {showAdd && <AddAppModal onClose={() => setShowAdd(false)} onCreated={onCreated} />}
            {reveal && (
                <TokenRevealModal
                    appKey={reveal.key} token={reveal.token}
                    onClose={() => { setReveal(null); setTick(t => t + 1); }}
                />
            )}
        </>
    );
}

function Cell({ label, value, color }) {
    return (
        <div>
            <div style={{ fontSize: 10, opacity: 0.6, fontWeight: 700 }}>{label}</div>
            <div style={{ fontWeight: 900, fontSize: 18, color: color ?? M.black }}>{value}</div>
        </div>
    );
}

const iconBox = {
    width: 44, height: 44,
    border: BORDER_THIN,
    display: 'grid', placeItems: 'center',
    fontSize: 22, fontWeight: 900,
    boxShadow: SHADOW_SM,
};
