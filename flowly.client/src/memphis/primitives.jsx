import { M, FONT, BORDER, BORDER_THIN, SHADOW, SHADOW_SM } from './theme';

export function Confetti({ seed = 0 }) {
    return (
        <svg
            style={{ position: 'absolute', inset: 0, opacity: 0.55, pointerEvents: 'none' }}
            width="100%"
            height="100%"
            aria-hidden
        >
            {Array.from({ length: 14 }).map((_, i) => {
                const x = ((i * 137 + seed * 53) % 1140) + 20;
                const y = ((i * 231 + seed * 71) % 680) + 20;
                return <circle key={i} cx={x} cy={y} r="3" fill={M.black} />;
            })}
            <path
                d="M 80 120 q 20 -20 40 0 t 40 0 t 40 0"
                fill="none"
                stroke={M.pink}
                strokeWidth="3"
                transform={`translate(${(seed * 50) % 400} ${(seed * 30) % 200})`}
            />
            <path d="M 800 620 q 20 -15 40 0 t 40 0" fill="none" stroke={M.teal} strokeWidth="3" />
            <polygon points="1100,80 1140,80 1120,50" fill={M.yellow} />
            <polygon points="50,660 90,660 70,690" fill={M.pink} />
            <polyline
                points="850,40 865,55 880,40 895,55 910,40 925,55"
                fill="none"
                stroke={M.black}
                strokeWidth="2"
            />
            <rect x="1040" y="560" width="20" height="20" fill={M.teal} transform="rotate(15 1050 570)" />
        </svg>
    );
}

export function Tag({ children, bg = M.black, color = M.yellow, rot = 0 }) {
    return (
        <div
            style={{
                display: 'inline-block',
                background: bg,
                color,
                padding: '4px 14px',
                fontSize: 11,
                letterSpacing: 3,
                fontWeight: 700,
                transform: `rotate(${rot}deg)`,
                fontFamily: FONT,
            }}
        >
            {children}
        </div>
    );
}

export function MBtn({ children, bg = M.black, color = M.cream, sm, as = 'span', ...rest }) {
    const Component = as;
    return (
        <Component
            {...rest}
            style={{
                display: 'inline-block',
                background: bg,
                color,
                border: BORDER_THIN,
                padding: sm ? '6px 12px' : '10px 18px',
                fontSize: sm ? 11 : 13,
                fontWeight: 700,
                letterSpacing: 1,
                boxShadow: SHADOW_SM,
                fontFamily: FONT,
                cursor: as === 'button' ? 'pointer' : undefined,
                textTransform: 'uppercase',
                ...rest.style,
            }}
        >
            {children}
        </Component>
    );
}

export function MCard({ children, bg = M.cream, rot = 0, style = {}, ...rest }) {
    return (
        <div
            {...rest}
            style={{
                background: bg,
                border: BORDER,
                boxShadow: SHADOW,
                padding: 18,
                transform: `rotate(${rot}deg)`,
                position: 'relative',
                overflow: 'hidden',
                ...style,
            }}
        >
            {children}
        </div>
    );
}
