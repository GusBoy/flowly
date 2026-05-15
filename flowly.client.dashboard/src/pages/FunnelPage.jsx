import { MCard, Tag, MBtn, M, BORDER, SHADOW } from 'flowly_shell/design';
import { useFunnel } from '../api/dashboard';

const STEP_COLORS = [M.pink, M.teal, M.yellow, M.lilac, M.pink];

export default function FunnelPage() {
    const { data, error, loading } = useFunnel();

    if (loading) return <Tag bg={M.black} color={M.yellow}>LOADING…</Tag>;
    if (error) return <Tag bg={M.pink} color={M.cream}>ERROR · {String(error.message)}</Tag>;

    const { steps, cliff, overallPct, overallDeltaPp } = data;
    const top = steps[0]?.value ?? 0;

    return (
        <>
            <Tag bg={M.pink} color={M.cream} rot={-1}>SPECIAL REPORT</Tag>
            <h1
                style={{
                    fontSize: 62,
                    fontWeight: 900,
                    letterSpacing: -2,
                    lineHeight: 0.95,
                    marginTop: 10,
                    marginBottom: 0,
                }}
            >
                where the{' '}
                <span
                    style={{
                        background: M.yellow,
                        padding: '0 8px',
                        border: BORDER,
                        boxShadow: SHADOW,
                        display: 'inline-block',
                        transform: 'skewX(-4deg)',
                    }}
                >
                    {top.toLocaleString()}
                </span>{' '}
                go.
            </h1>
            <div style={{ fontSize: 15, opacity: 0.7, fontWeight: 500, marginTop: 10, maxWidth: 640 }}>
                {steps.length} steps · {steps.length - 1} drop-offs · one big cliff between{' '}
                {steps[cliff.fromIndex]?.label?.toLowerCase()} and{' '}
                {steps[cliff.toIndex]?.label?.toLowerCase()}.
            </div>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${steps.length}, 1fr)`,
                    gap: 14,
                    marginTop: 28,
                    alignItems: 'end',
                }}
            >
                {steps.map((s, i) => {
                    const dropPct = i < steps.length - 1 ? steps[i + 1].pct - s.pct : null;
                    return (
                        <div key={s.label}>
                            <MCard
                                bg={STEP_COLORS[i % STEP_COLORS.length]}
                                rot={(i - 2) * 0.8}
                                style={{
                                    height: 60 + s.pct * 2.2,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'flex-end',
                                }}
                            >
                                <div
                                    style={{
                                        fontSize: 38,
                                        fontWeight: 900,
                                        lineHeight: 1,
                                        letterSpacing: -1,
                                    }}
                                >
                                    {s.value.toLocaleString()}
                                </div>
                                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2 }}>{s.pct}%</div>
                            </MCard>
                            <div
                                style={{
                                    marginTop: 10,
                                    fontSize: 12,
                                    fontWeight: 900,
                                    letterSpacing: 2,
                                    textAlign: 'center',
                                }}
                            >
                                {s.label}
                            </div>
                            {dropPct !== null && (
                                <div
                                    style={{
                                        textAlign: 'center',
                                        fontSize: 12,
                                        fontWeight: 700,
                                        color: M.pink,
                                        marginTop: 4,
                                        letterSpacing: 1,
                                    }}
                                >
                                    {dropPct}%
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 18 }}>
                <MCard bg={M.cream} rot={-0.5}>
                    <Tag bg={M.black} color={M.yellow}>
                        THE CLIFF · STEP {cliff.fromIndex + 1} → {cliff.toIndex + 1}
                    </Tag>
                    <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.15, marginTop: 10 }}>
                        {steps[cliff.fromIndex]?.label} people drop off hardest at the{' '}
                        {steps[cliff.toIndex]?.label?.toLowerCase()} step.
                    </div>
                    <div style={{ fontSize: 13, lineHeight: 1.55, marginTop: 10, opacity: 0.8 }}>
                        {cliff.analysis}
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                        <MBtn sm bg={M.pink} color={M.cream}>open bug</MBtn>
                        <MBtn sm bg={M.teal}>filter cohort</MBtn>
                        <MBtn sm bg={M.cream} color={M.black}>pin →</MBtn>
                    </div>
                </MCard>
                <MCard bg={M.lilac} rot={0.6}>
                    <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>BIG NUMBER</div>
                    <div
                        style={{
                            fontSize: 120,
                            fontWeight: 900,
                            lineHeight: 1,
                            letterSpacing: -5,
                            marginTop: 4,
                        }}
                    >
                        {overallPct}
                        <span style={{ fontSize: 56 }}>%</span>
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>overall install → sub</div>
                    {overallDeltaPp != null && (
                        <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>
                            {overallDeltaPp >= 0 ? '↑' : '↓'} {Math.abs(overallDeltaPp)}pp vs last fortnight
                        </div>
                    )}
                </MCard>
            </div>
        </>
    );
}
