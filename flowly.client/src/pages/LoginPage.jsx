import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { M, FONT, FONT_UI, BORDER, BORDER_HAIR } from '../memphis/theme';
import { useAuth } from '../auth/AuthContext';

export default function LoginPage() {
    const { signIn, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const redirectTo = location.state?.from?.pathname ?? '/dashboard/overview';

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isAuthenticated) navigate(redirectTo, { replace: true });
    }, [isAuthenticated, navigate, redirectTo]);

    async function handleSignIn() {
        setError('');
        setLoading(true);
        try {
            await signIn();
        } catch (err) {
            if (err?.errorCode !== 'user_cancelled') {
                setError(err.message || 'Sign-in failed');
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <AuthLayout>
            <Kicker>LOG IN · TO YOUR ACCOUNT</Kicker>
            <Headline>Welcome back to Flowly.</Headline>
            {error && <ErrorBox>{error}</ErrorBox>}
            <button
                onClick={handleSignIn}
                disabled={loading}
                style={{ ...primaryBtnStyle, marginTop: 16, opacity: loading ? 0.5 : 1 }}
            >
                {loading ? 'Opening sign-in…' : 'Sign in with Flowly'}
            </button>
            <BottomLink>
                New to Flowly? Account creation is included in the sign-in flow.
            </BottomLink>
        </AuthLayout>
    );
}

// ─── Editorial auth layout (shared with SignupPage) ────────────────────────

export function AuthLayout({ children }) {
    return (
        <div style={pageStyle}>
            <div style={{ width: '100%', maxWidth: 420 }}>
                <Brand />
                <div style={cardStyle}>{children}</div>
            </div>
        </div>
    );
}

export function Brand() {
    return (
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <Link to="/login" style={{
                display: 'inline-block',
                fontFamily: FONT,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: -0.5,
                textDecoration: 'none',
                color: M.black,
            }}>
                Flowly
            </Link>
            <div style={{
                fontFamily: FONT_UI,
                fontSize: 10,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: M.red,
                fontWeight: 600,
                marginTop: 6,
            }}>
                PRODUCT ANALYTICS · EDITORIAL EDITION
            </div>
        </div>
    );
}

export function Kicker({ children }) {
    return (
        <div style={{
            fontFamily: FONT_UI,
            fontSize: 10,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: M.red,
            fontWeight: 600,
        }}>
            {children}
        </div>
    );
}

export function Headline({ children }) {
    return (
        <h1 style={{
            fontFamily: FONT,
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: -0.5,
            lineHeight: 1.2,
            margin: '6px 0 22px',
        }}>
            {children}
        </h1>
    );
}

export function Field({ label, trailing, children }) {
    return (
        <label style={{ display: 'block' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 6 }}>
                <span style={labelStyle}>{label}</span>
                <span style={{ flex: 1 }} />
                {trailing}
            </div>
            {children}
        </label>
    );
}

export function Separator() {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '20px 0' }}>
            <div style={{ flex: 1, borderTop: BORDER_HAIR }} />
            <span style={{ fontSize: 10, fontFamily: FONT_UI, fontWeight: 700, letterSpacing: 2, opacity: 0.5 }}>OR</span>
            <div style={{ flex: 1, borderTop: BORDER_HAIR }} />
        </div>
    );
}

export function ErrorBox({ children }) {
    return (
        <div style={{
            color: M.red,
            borderLeft: `2px solid ${M.red}`,
            paddingLeft: 12,
            paddingTop: 4,
            paddingBottom: 4,
            fontSize: 13,
            fontFamily: FONT_UI,
            fontStyle: 'italic',
        }}>
            {children}
        </div>
    );
}

export function BottomLink({ children }) {
    return (
        <div style={{
            textAlign: 'center',
            marginTop: 24,
            fontFamily: FONT_UI,
            fontSize: 13,
            color: M.black,
            opacity: 0.75,
        }}>
            {children}
        </div>
    );
}

// ─── shared styles ─────────────────────────────────────────────────────────

export const pageStyle = {
    minHeight: '100vh',
    background: M.cream,
    fontFamily: FONT,
    color: M.black,
    display: 'grid',
    placeItems: 'center',
    padding: '40px 24px',
};

export const cardStyle = {
    background: M.white,
    border: BORDER,
    padding: '32px 32px 28px',
};

export const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
};

export const inputStyle = {
    width: '100%',
    background: M.white,
    border: `1px solid ${M.black}`,
    color: M.black,
    padding: '10px 12px',
    fontSize: 15,
    fontFamily: FONT,
    outline: 'none',
    boxSizing: 'border-box',
};

export const labelStyle = {
    fontFamily: FONT_UI,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: 700,
    textTransform: 'uppercase',
};

export const primaryBtnStyle = {
    width: '100%',
    background: M.black,
    color: M.white,
    border: `1px solid ${M.black}`,
    padding: '11px 16px',
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    fontFamily: FONT_UI,
    cursor: 'pointer',
    marginTop: 6,
};

export const linkStyle = {
    color: M.red,
    textDecoration: 'underline',
    fontWeight: 600,
};

export const trailingLink = {
    fontFamily: FONT_UI,
    fontSize: 11,
    fontWeight: 500,
    color: M.black,
    opacity: 0.6,
    textDecoration: 'underline',
};

export const hintStyle = {
    fontFamily: FONT_UI,
    fontSize: 11,
    fontStyle: 'italic',
    opacity: 0.55,
    marginTop: 18,
    paddingTop: 12,
    borderTop: BORDER_HAIR,
    textAlign: 'center',
};

const code = {
    fontFamily: 'ui-monospace, "SF Mono", monospace',
    fontSize: 10,
    background: M.cream,
    padding: '1px 5px',
    border: BORDER_HAIR,
};
