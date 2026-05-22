import { M, FONT, FONT_UI, BORDER, BORDER_THIN, BORDER_HAIR } from './theme';

// Subtle scatter of ink dots — replaces the Memphis confetti. Reads as paper grain.
export function Confetti({ seed = 0 }) {
    return (
        <svg
            style={{ position: 'absolute', inset: 0, opacity: 0.06, pointerEvents: 'none' }}
            width="100%"
            height="100%"
            aria-hidden
        >
            {Array.from({ length: 40 }).map((_, i) => {
                const x = ((i * 137 + seed * 53) % 1140) + 20;
                const y = ((i * 231 + seed * 71) % 680) + 20;
                return <circle key={i} cx={x} cy={y} r="1" fill={M.black} />;
            })}
        </svg>
    );
}

// Editorial kicker — small uppercase tracked label. `rot` is ignored (kept for API compat).
export function Tag({ children, bg = 'transparent', color = M.red }) {
    const isInk = bg === 'transparent' || bg === M.cream || bg === M.white;
    return (
        <span
            style={{
                display: 'inline-block',
                background: isInk ? 'transparent' : bg,
                color: isInk ? color : M.white,
                padding: isInk ? '0' : '2px 8px',
                fontSize: 11,
                letterSpacing: 3,
                fontWeight: 700,
                textTransform: 'uppercase',
                fontFamily: FONT_UI,
            }}
        >
            {children}
        </span>
    );
}

// Editorial button: hairline border, fill on hover, sans typography.
// Preserves the `MBtn` API (sm, bg, color, as).
export function MBtn({ children, bg = M.black, color = M.white, sm, as = 'span', ...rest }) {
    const Component = as;
    return (
        <Component
            {...rest}
            style={{
                display: 'inline-block',
                background: bg,
                color,
                border: `1px solid ${M.black}`,
                padding: sm ? '5px 12px' : '9px 18px',
                fontSize: sm ? 11 : 12,
                fontWeight: 600,
                letterSpacing: 1.5,
                fontFamily: FONT_UI,
                cursor: as === 'button' ? 'pointer' : undefined,
                textTransform: 'uppercase',
                textDecoration: 'none',
                ...rest.style,
            }}
        >
            {children}
        </Component>
    );
}

// Editorial card — thin border, white paper, no shadow, no rotation.
// `rot` is accepted but ignored.
export function MCard({ children, bg = M.white, style = {}, ...rest }) {
    return (
        <div
            {...rest}
            style={{
                background: bg,
                border: BORDER,
                padding: 22,
                position: 'relative',
                ...style,
            }}
        >
            {children}
        </div>
    );
}

// Editorial figure label — "FIG N — TITLE" with optional hint.
// New, but exported in the same module so dashboards can pick it up.
export function FigLabel({ n, title, hint }) {
    return (
        <div style={{ marginBottom: 8 }}>
            <div style={{
                fontFamily: FONT_UI,
                fontSize: 10,
                letterSpacing: 2,
                textTransform: 'uppercase',
                fontWeight: 700,
            }}>
                FIG {n} — {title}
            </div>
            {hint && (
                <div style={{
                    fontSize: 12,
                    opacity: 0.7,
                    fontStyle: 'italic',
                    marginTop: 2,
                }}>
                    {hint}
                </div>
            )}
        </div>
    );
}

// Editorial byline — kicker + headline + dek + byline.
export function Byline({ kicker, headline, dek, byline }) {
    return (
        <div>
            {kicker && (
                <div style={{
                    fontFamily: FONT_UI,
                    fontSize: 11,
                    letterSpacing: 3,
                    textTransform: 'uppercase',
                    color: M.red,
                    fontWeight: 600,
                }}>
                    {kicker}
                </div>
            )}
            <h1 style={{
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: -1,
                lineHeight: 1.05,
                marginTop: 6,
                marginBottom: 0,
                fontFamily: FONT,
            }}>
                {headline}
            </h1>
            {dek && (
                <div style={{
                    fontSize: 15,
                    fontStyle: 'italic',
                    opacity: 0.75,
                    marginTop: 8,
                    maxWidth: 720,
                    lineHeight: 1.45,
                }}>
                    {dek}
                </div>
            )}
            {byline && (
                <div style={{
                    fontFamily: FONT_UI,
                    fontSize: 11,
                    letterSpacing: 1.5,
                    textTransform: 'uppercase',
                    opacity: 0.55,
                    marginTop: 10,
                }}>
                    {byline}
                </div>
            )}
        </div>
    );
}
