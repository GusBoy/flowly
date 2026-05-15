import { useEffect, useRef, useState } from 'react';
import { MCard, Tag, MBtn, M, BORDER_THIN, SHADOW_SM } from 'flowly_shell/design';

const MAX_EVENTS = 50;
const ROTATIONS = [-0.6, 0.4, -0.2, 0.6, -0.4, 0.3];
const COLORS = [M.cream, M.white, M.yellow, M.lilac, M.teal, M.pink];

function formatTime(ts) {
    return new Date(ts).toLocaleTimeString('en-GB', { hour12: false });
}

function formatProps(props) {
    if (!props || Object.keys(props).length === 0) return null;
    return Object.entries(props).map(([k, v]) => `${k}: ${v}`).join(', ');
}

export default function EventsPage() {
    const [events, setEvents] = useState([]);
    const [connected, setConnected] = useState(false);
    const esRef = useRef(null);

    useEffect(() => {
        const es = new EventSource('/v1/events/live');
        esRef.current = es;

        es.onopen = () => setConnected(true);
        es.onerror = () => setConnected(false);

        es.onmessage = e => {
            const evt = JSON.parse(e.data);
            setEvents(prev => [evt, ...prev].slice(0, MAX_EVENTS));
        };

        return () => {
            es.close();
            setConnected(false);
        };
    }, []);

    return (
        <>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <h1 style={{ fontSize: 60, fontWeight: 900, letterSpacing: -2, lineHeight: 1, margin: 0 }}>
                    events <span style={{ color: M.teal }}>·</span>{' '}
                    <span style={{ fontStyle: 'italic', opacity: 0.4 }}>live feed</span>
                </h1>
                <Tag bg={connected ? M.teal : M.pink} color={connected ? M.black : M.cream} rot={-2}>
                    {connected ? 'ONLINE' : 'CONNECTING…'}
                </Tag>
            </div>

            {events.length === 0 ? (
                <MCard bg={M.cream} rot={-0.4} style={{ marginTop: 28, textAlign: 'center', padding: 40 }}>
                    <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900, opacity: 0.6 }}>
                        WAITING…
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 700, marginTop: 8 }}>
                        send a <code
                            style={{
                                background: M.yellow,
                                padding: '2px 6px',
                                border: BORDER_THIN,
                                boxShadow: SHADOW_SM,
                                fontFamily: 'monospace',
                            }}
                        >POST /v1/events</code> to see it here.
                    </div>
                </MCard>
            ) : (
                <div
                    style={{
                        marginTop: 22,
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: 14,
                    }}
                >
                    {events.map((evt, i) => {
                        const props = formatProps(evt.properties);
                        return (
                            <MCard
                                key={evt.id}
                                bg={COLORS[i % COLORS.length]}
                                rot={ROTATIONS[i % ROTATIONS.length]}
                                style={{ padding: 14 }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        gap: 10,
                                        alignItems: 'center',
                                        flexWrap: 'wrap',
                                    }}
                                >
                                    <span
                                        style={{
                                            fontSize: 11,
                                            letterSpacing: 2,
                                            fontWeight: 900,
                                            opacity: 0.6,
                                            fontVariantNumeric: 'tabular-nums',
                                        }}
                                    >
                                        {formatTime(evt.timestamp)}
                                    </span>
                                    <MBtn sm bg={M.black} color={M.yellow}>{evt.eventName}</MBtn>
                                    <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.7 }}>
                                        {evt.userId}
                                    </span>
                                </div>
                                {props && (
                                    <div
                                        style={{
                                            marginTop: 8,
                                            fontSize: 12,
                                            fontWeight: 500,
                                            opacity: 0.8,
                                            wordBreak: 'break-word',
                                        }}
                                    >
                                        {props}
                                    </div>
                                )}
                            </MCard>
                        );
                    })}
                </div>
            )}
        </>
    );
}
