import { MCard, Tag, M } from 'flowly_shell/design';

export default function RetentionPage() {
    return (
        <>
            <Tag bg={M.lilac} color={M.black} rot={-1}>COMING SOON</Tag>
            <h1 style={{ fontSize: 60, fontWeight: 900, letterSpacing: -2, lineHeight: 1, marginTop: 10 }}>
                retention <span style={{ color: M.pink }}>·</span>{' '}
                <span style={{ fontStyle: 'italic', opacity: 0.4 }}>cohort heatmap</span>
            </h1>
            <MCard bg={M.cream} rot={0.4} style={{ marginTop: 28, padding: 40, textAlign: 'center' }}>
                <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 900, opacity: 0.6 }}>
                    NOT YET BUILT
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, marginTop: 8 }}>
                    cohort retention heatmap (D1 / D7 / D14 / D30) — part of Phase 2.
                </div>
            </MCard>
        </>
    );
}
