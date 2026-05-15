import { useState } from 'react';
import { MCard, Tag, MBtn, M, BORDER, BORDER_THIN, SHADOW, SHADOW_SM } from 'flowly_shell/design';
import { useAuth } from 'flowly_shell/auth';
import { postAsk } from '../api/ask';

const STARTER_SUGGESTIONS = [
    'compare retention by acquisition source',
    'show me churn risk for paid users',
    'which event predicts week-2 return?',
    'biggest revenue leak this week?',
];

const PINNED = [
    '★ paywall by device',
    '★ monday drop thread',
    '★ codec bug (macOS 14.3)',
];

function nowTime() {
    return new Date().toLocaleTimeString('en-GB', { hour12: false }).slice(0, 5);
}

function EmbeddedChart({ chart }) {
    if (!chart || chart.type !== 'bars') return null;
    const max = Math.max(...chart.data.map(d => d.value));
    return (
        <div
            style={{
                marginTop: 12,
                border: BORDER_THIN,
                padding: 10,
                background: M.cream,
            }}
        >
            <div
                style={{
                    fontSize: 10,
                    letterSpacing: 2,
                    fontWeight: 900,
                    opacity: 0.6,
                    marginBottom: 6,
                }}
            >
                {chart.title}
            </div>
            <svg width="100%" height="90" viewBox="0 0 500 90">
                {chart.data.map((d, i) => {
                    const h = (d.value / max) * 80;
                    return (
                        <g key={i}>
                            <rect
                                x={i * 120 + 30}
                                y={90 - h}
                                width="80"
                                height={h}
                                fill={[M.teal, M.teal, M.yellow, M.pink][i % 4]}
                                stroke={M.black}
                                strokeWidth="2.5"
                            />
                            <text
                                x={i * 120 + 70}
                                y={90 - h - 6}
                                textAnchor="middle"
                                fontSize="13"
                                fontWeight="900"
                                fill={M.black}
                            >
                                {d.value}
                                {d.unit ?? ''}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}

function UserBubble({ author, time, text, rot }) {
    return (
        <div style={{ alignSelf: 'flex-end', maxWidth: '80%' }}>
            <MCard bg={M.yellow} rot={rot}>
                <div style={{ fontSize: 10, letterSpacing: 2, fontWeight: 900, opacity: 0.6 }}>
                    {author.toUpperCase()} · {time}
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>{text}</div>
            </MCard>
        </div>
    );
}

function AiBubble({ time, html, chart, suggestions }) {
    return (
        <div style={{ maxWidth: '92%' }}>
            <MCard bg={M.white} rot={-0.5}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div
                        style={{
                            width: 30,
                            height: 30,
                            background: M.teal,
                            border: '2px solid ' + M.black,
                            borderRadius: '50%',
                            display: 'grid',
                            placeItems: 'center',
                            fontSize: 12,
                            fontWeight: 900,
                        }}
                    >
                        AI
                    </div>
                    <span style={{ fontSize: 10, letterSpacing: 2, fontWeight: 900, opacity: 0.6 }}>
                        ANALYST · {time}
                    </span>
                </div>
                <div
                    style={{ fontSize: 14, fontWeight: 500, marginTop: 10, lineHeight: 1.5 }}
                    dangerouslySetInnerHTML={{ __html: html }}
                />
                <EmbeddedChart chart={chart} />
                {suggestions?.length > 0 && (
                    <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
                        {suggestions.map(s => (
                            <MBtn key={s} sm bg={M.teal}>{s}</MBtn>
                        ))}
                        <MBtn sm bg={M.cream} color={M.black}>pin</MBtn>
                    </div>
                )}
            </MCard>
        </div>
    );
}

export default function AskPage() {
    const { email } = useAuth();
    const author = email?.split('@')[0] ?? 'you';

    const [messages, setMessages] = useState(() => [
        {
            kind: 'user',
            time: '18:42',
            text: "why did monday's onboarding fall off a cliff?",
            rot: 0.5,
        },
        {
            kind: 'ai',
            time: '18:42',
            html:
                "Monday's <b>onboarding_complete</b> rate hit <b style='background:#ff4aa3;color:#fef6e4;padding:0 4px'>52%</b> — down from a 69% weekday baseline. It correlates with an App Store feature (+340% unqualified traffic), and a first-run prompt that times out on slow networks.",
            chart: {
                type: 'bars',
                title: 'ONBOARDING COMPLETION · LAST 4 MONDAYS',
                data: [
                    { value: 69, unit: '%' },
                    { value: 64, unit: '%' },
                    { value: 58, unit: '%' },
                    { value: 52, unit: '%' },
                ],
            },
            suggestions: ['show aso cohort', 'open bug'],
        },
    ]);
    const [draft, setDraft] = useState('');
    const [sending, setSending] = useState(false);

    async function send(e) {
        e?.preventDefault();
        const q = draft.trim();
        if (!q || sending) return;
        setSending(true);
        const time = nowTime();
        const userMsg = { kind: 'user', time, text: q, rot: (Math.random() - 0.5) * 1.4 };
        setMessages(m => [...m, userMsg]);
        setDraft('');
        try {
            const reply = await postAsk(q);
            setMessages(m => [
                ...m,
                {
                    kind: 'ai',
                    time: nowTime(),
                    html: reply.answer,
                    chart: reply.embeddedChart,
                    suggestions: reply.suggestions,
                },
            ]);
        } catch (err) {
            setMessages(m => [
                ...m,
                {
                    kind: 'ai',
                    time: nowTime(),
                    html: `<b style="color:${M.pink}">error:</b> ${String(err.message)}`,
                },
            ]);
        } finally {
            setSending(false);
        }
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 130px)' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <h1 style={{ fontSize: 60, fontWeight: 900, letterSpacing: -2, lineHeight: 1, margin: 0 }}>
                    ask
                </h1>
                <span style={{ fontSize: 18, fontStyle: 'italic', opacity: 0.5 }}>the AI analyst</span>
                <Tag bg={M.teal} rot={-2}>ONLINE</Tag>
            </div>

            <div
                style={{
                    flex: 1,
                    display: 'grid',
                    gridTemplateColumns: '1.6fr 1fr',
                    gap: 18,
                    marginTop: 18,
                    minHeight: 0,
                }}
            >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, overflow: 'hidden' }}>
                    {messages.map((m, i) =>
                        m.kind === 'user' ? (
                            <UserBubble
                                key={i}
                                author={i === 0 ? 'gus' : author}
                                time={m.time}
                                text={m.text}
                                rot={m.rot}
                            />
                        ) : (
                            <AiBubble
                                key={i}
                                time={m.time}
                                html={m.html}
                                chart={m.chart}
                                suggestions={m.suggestions}
                            />
                        )
                    )}
                    <div style={{ flex: 1 }} />

                    <form
                        onSubmit={send}
                        style={{
                            border: BORDER,
                            background: M.white,
                            padding: '14px 16px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            boxShadow: SHADOW,
                            transform: 'rotate(-0.3deg)',
                        }}
                    >
                        <span style={{ fontSize: 20, fontWeight: 900, color: M.pink }}>{'>'}</span>
                        <input
                            type="text"
                            placeholder="ask anything about 2.4M events…"
                            value={draft}
                            onChange={e => setDraft(e.target.value)}
                            style={{
                                flex: 1,
                                fontSize: 15,
                                fontWeight: 500,
                                border: 'none',
                                background: 'transparent',
                                outline: 'none',
                                fontFamily: 'inherit',
                                color: M.black,
                            }}
                            disabled={sending}
                        />
                        <MBtn as="button" type="submit" sm bg={M.black} color={M.yellow}>
                            {sending ? '…' : '↵ ASK'}
                        </MBtn>
                    </form>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <MCard bg={M.lilac} rot={0.6}>
                        <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>TRY ASKING</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10 }}>
                            {STARTER_SUGGESTIONS.map(s => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => setDraft(s)}
                                    style={{
                                        background: M.cream,
                                        border: BORDER_THIN,
                                        padding: '8px 12px',
                                        fontSize: 12,
                                        fontWeight: 600,
                                        boxShadow: SHADOW_SM,
                                        textAlign: 'left',
                                        cursor: 'pointer',
                                        fontFamily: 'inherit',
                                        color: M.black,
                                    }}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </MCard>
                    <MCard bg={M.teal} rot={-0.5}>
                        <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>CONTEXT</div>
                        <div style={{ fontSize: 13, fontWeight: 600, marginTop: 8, lineHeight: 1.5 }}>
                            3 apps · 14-day window<br />
                            ClipMind · Bulk Mailer · Email Extr.
                        </div>
                        <div style={{ marginTop: 10, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                            <MBtn sm bg={M.cream} color={M.black}>⚙ adjust scope</MBtn>
                        </div>
                    </MCard>
                    <MCard bg={M.cream} rot={0.4} style={{ flex: 1 }}>
                        <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900 }}>PINNED</div>
                        <div style={{ fontSize: 13, fontWeight: 600, marginTop: 10, lineHeight: 1.7 }}>
                            {PINNED.map(p => (
                                <div key={p}>{p}</div>
                            ))}
                        </div>
                    </MCard>
                </div>
            </div>
        </div>
    );
}
