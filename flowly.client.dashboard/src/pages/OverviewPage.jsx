import { MCard, Tag, MBtn, M, BORDER, BORDER_THIN, SHADOW, SHADOW_MD } from 'flowly_shell/design';
import { useOverview } from '../api/dashboard';

const KPI_CARDS = [
    { key: 'dau', title: 'DAILY ACTIVES', bg: M.pink, rot: -1.5, pattern: 'dots' },
    { key: 'conversion', title: 'CONVERSION', bg: M.teal, rot: 1, pattern: 'stripes' },
    { key: 'retentionD30', title: 'RETENTION D30', bg: M.yellow, rot: -0.5, pattern: 'grid' },
];

function PatternSvg({ kind }) {
    return (
        <svg style={{ position: 'absolute', bottom: -6, right: -6, width: 70, height: 70 }} aria-hidden>
            {kind === 'dots' &&
                Array.from({ length: 9 }).map((_, i) => (
                    <circle
                        key={i}
                        cx={(i % 3) * 22 + 12}
                        cy={Math.floor(i / 3) * 22 + 12}
                        r="3"
                        fill={M.black}
                    />
                ))}
            {kind === 'stripes' &&
                Array.from({ length: 6 }).map((_, i) => (
                    <line key={i} x1="0" y1={i * 12} x2="70" y2={i * 12 - 30} stroke={M.black} strokeWidth="2.5" />
                ))}
            {kind === 'grid' && (
                <g stroke={M.black} strokeWidth="2" fill="none">
                    <path d="M 0 0 L 70 0 L 70 70 L 0 70 Z M 23 0 L 23 70 M 46 0 L 46 70 M 0 23 L 70 23 M 0 46 L 70 46" />
                </g>
            )}
        </svg>
    );
}

function formatBig(n) {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)} MILLION`;
    if (n >= 1_000) return n.toLocaleString();
    return String(n);
}

export default function OverviewPage() {
    const { data, error, loading } = useOverview();

    if (loading) return <Tag bg={M.black} color={M.yellow}>LOADING…</Tag>;
    if (error) return <Tag bg={M.pink} color={M.cream}>ERROR · {String(error.message)}</Tag>;

    const kpiValues = {
        dau: { big: data.dau.toLocaleString(), sub: `↑ ${data.dauDeltaPct}% vs prev fortnight` },
        conversion: { big: `${(data.conversion * 100).toFixed(1)}%`, sub: 'paywall → subscribed' },
        retentionD30: { big: `${Math.round(data.retentionD30 * 100)}%`, sub: 'march cohort' },
    };

    const maxTrend = Math.max(...data.trend14d);

    return (
        <>
            <Tag bg={M.black} color={M.yellow} rot={-1.5}>
                FLOWLY · APRIL 23 · THURSDAY
            </Tag>
            <h1
                style={{
                    fontSize: 78,
                    fontWeight: 900,
                    lineHeight: 0.9,
                    letterSpacing: -3,
                    marginTop: 10,
                    marginBottom: 0,
                }}
            >
                today your apps did{' '}
                <span
                    style={{
                        background: M.yellow,
                        padding: '0 10px',
                        display: 'inline-block',
                        transform: 'skewX(-6deg)',
                        border: BORDER,
                        boxShadow: SHADOW,
                    }}
                >
                    {formatBig(data.totalEventsToday)}
                </span>{' '}
                things.
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginTop: 30 }}>
                {KPI_CARDS.map(card => (
                    <MCard key={card.key} bg={card.bg} rot={card.rot}>
                        <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>{card.title}</div>
                        <div
                            style={{
                                fontSize: 68,
                                fontWeight: 900,
                                lineHeight: 1,
                                letterSpacing: -2,
                                marginTop: 8,
                            }}
                        >
                            {kpiValues[card.key].big}
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>
                            {kpiValues[card.key].sub}
                        </div>
                        <PatternSvg kind={card.pattern} />
                    </MCard>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 18, marginTop: 22 }}>
                <MCard bg={M.cream} rot={0.5}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                        <Tag bg={M.teal} color={M.black} rot={-2}>
                            TREND · 14 DAYS
                        </Tag>
                        <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.6 }}>daily active users</span>
                    </div>
                    <svg width="100%" height="150" viewBox="0 0 600 150">
                        {data.trend14d.map((v, i) => {
                            const h = (v / maxTrend) * 130;
                            return (
                                <rect
                                    key={i}
                                    x={i * 40 + 16}
                                    y={150 - h}
                                    width="28"
                                    height={h}
                                    fill={[M.pink, M.teal, M.yellow, M.lilac][i % 4]}
                                    stroke={M.black}
                                    strokeWidth="2.5"
                                />
                            );
                        })}
                    </svg>
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: 10,
                            fontWeight: 700,
                            marginTop: 2,
                            opacity: 0.6,
                        }}
                    >
                        <span>APR 10</span>
                        <span>APR 16</span>
                        <span>APR 23</span>
                    </div>
                </MCard>

                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div
                        style={{
                            width: 78,
                            height: 78,
                            background: M.teal,
                            border: BORDER,
                            borderRadius: '50%',
                            display: 'grid',
                            placeItems: 'center',
                            fontSize: 32,
                            fontWeight: 900,
                            flexShrink: 0,
                            boxShadow: SHADOW_MD,
                        }}
                    >
                        AI
                    </div>
                    <div
                        style={{
                            flex: 1,
                            background: M.white,
                            border: BORDER,
                            padding: '14px 18px',
                            position: 'relative',
                            boxShadow: SHADOW_MD,
                            transform: 'rotate(-0.5deg)',
                        }}
                    >
                        <div
                            style={{
                                position: 'absolute',
                                left: -18,
                                top: 24,
                                width: 0,
                                height: 0,
                                borderTop: '10px solid transparent',
                                borderBottom: '10px solid transparent',
                                borderRight: `18px solid ${M.black}`,
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                left: -14,
                                top: 26,
                                width: 0,
                                height: 0,
                                borderTop: '8px solid transparent',
                                borderBottom: '8px solid transparent',
                                borderRight: `14px solid ${M.white}`,
                            }}
                        />
                        <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 700, opacity: 0.5 }}>
                            AI · TODAY'S TAKE
                        </div>
                        <div style={{ fontSize: 15, lineHeight: 1.45, fontWeight: 500, marginTop: 6 }}>
                            {data.aiTake}
                        </div>
                        <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                            <MBtn sm bg={M.pink}>→ drill</MBtn>
                            <MBtn sm bg={M.cream} color={M.black}>pin</MBtn>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
