import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { M, FONT, BORDER, BORDER_THIN, SHADOW, SHADOW_SM, SHADOW_MD } from '../memphis/theme';
import { Confetti, MBtn, Tag } from '../memphis/primitives';
import { useAuth } from '../auth/AuthContext';
import { GOOGLE_CONFIGURED } from '../auth/googleConfig';

export default function LoginPage() {
    const { signInWithEmail, signInWithGoogle } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const redirectTo = location.state?.from?.pathname ?? '/dashboard/overview';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function submit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await signInWithEmail(email, password);
            navigate(redirectTo, { replace: true });
        } catch (err) {
            setError(err.message || 'Could not sign in');
        } finally {
            setLoading(false);
        }
    }

    async function onGoogleSuccess(response) {
        setError('');
        setLoading(true);
        try {
            await signInWithGoogle(response.credential);
            navigate(redirectTo, { replace: true });
        } catch (err) {
            setError(err.message || 'Google sign-in failed');
        } finally {
            setLoading(false);
        }
    }

    function onForgotPassword(e) {
        e.preventDefault();
        alert('Password reset is not implemented yet. Ask the workspace owner to reset it for you.');
    }

    return (
        <AuthLayout>
            <Tag bg={M.teal} rot={-1.5}>LOG IN TO FLOWLY</Tag>
            <h2 style={titleStyle}>welcome back</h2>

            <form onSubmit={submit} style={formStyle}>
                <Field label="EMAIL">
                    <input
                        type="email" value={email} onChange={e => setEmail(e.target.value)}
                        placeholder="you@studio.dev" required autoFocus
                        style={inputStyle}
                    />
                </Field>
                <Field label="PASSWORD"
                       trailing={
                           <a href="#forgot" onClick={onForgotPassword} style={forgotLinkStyle}>
                               forgot?
                           </a>
                       }>
                    <input
                        type="password" value={password} onChange={e => setPassword(e.target.value)}
                        placeholder="••••••••" required minLength={6}
                        style={inputStyle}
                    />
                </Field>
                {error && <ErrorBox>{error}</ErrorBox>}
                <MBtn as="button" type="submit" disabled={loading}
                      bg={M.black} color={M.yellow}
                      style={{ marginTop: 6, width: '100%', fontSize: 14, letterSpacing: 2, opacity: loading ? 0.5 : 1 }}>
                    {loading ? 'loading…' : '↵ continue'}
                </MBtn>
            </form>

            {GOOGLE_CONFIGURED ? (
                <>
                    <Separator />
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <GoogleLogin
                            onSuccess={onGoogleSuccess}
                            onError={() => setError('Google sign-in cancelled')}
                            theme="filled_black"
                            size="large"
                            text="signin_with"
                            shape="rectangular"
                        />
                    </div>
                </>
            ) : (
                <div style={hintStyle}>
                    Google sign-in disabled — ask admin to set <code>VITE_GOOGLE_CLIENT_ID</code>
                </div>
            )}

            <BottomLink>
                Don't have an account?{' '}
                <Link to="/signup" style={linkStyle}>Sign up</Link>
            </BottomLink>
        </AuthLayout>
    );
}

// ─── shared layout components ───────────────────────────────────────────────

export function AuthLayout({ children }) {
    return (
        <div style={pageStyle}>
            <div style={{ position: 'absolute', inset: 0 }}>
                <Confetti seed={5} />
            </div>
            <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 440 }}>
                <Brand />
                <div style={cardStyle}>{children}</div>
            </div>
        </div>
    );
}

function Brand() {
    return (
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <Link to="/login" style={{
                display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 44,
                fontWeight: 900, letterSpacing: -2, textDecoration: 'none', color: M.black,
            }}>
                <span style={{ display: 'inline-block', width: 32, height: 32, background: M.pink, border: BORDER_THIN, transform: 'rotate(12deg)', boxShadow: SHADOW_SM }} />
                <span style={{ background: M.yellow, padding: '0 12px', border: BORDER, boxShadow: SHADOW }}>FLOWLY</span>
            </Link>
            <div style={{ marginTop: 14 }}>
                <Tag bg={M.black} color={M.yellow} rot={-1.5}>
                    PRODUCT ANALYTICS · 80S EDITION
                </Tag>
            </div>
        </div>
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0' }}>
            <div style={{ flex: 1, borderTop: `2px dashed ${M.black}` }} />
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 3, opacity: 0.5 }}>OR</span>
            <div style={{ flex: 1, borderTop: `2px dashed ${M.black}` }} />
        </div>
    );
}

export function ErrorBox({ children }) {
    return (
        <div style={{ background: M.pink, color: M.cream, border: BORDER_THIN, padding: '8px 12px', fontSize: 13, fontWeight: 700, boxShadow: SHADOW_SM }}>
            {children}
        </div>
    );
}

export function BottomLink({ children }) {
    return (
        <div style={{ textAlign: 'center', marginTop: 22, fontSize: 13, fontWeight: 700 }}>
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
    position: 'relative',
    display: 'grid',
    placeItems: 'center',
    padding: 24,
    overflow: 'hidden',
};

export const cardStyle = {
    background: M.white,
    border: BORDER,
    boxShadow: SHADOW,
    padding: 28,
    transform: 'rotate(-0.4deg)',
};

export const titleStyle = {
    fontSize: 28, fontWeight: 900, letterSpacing: -1,
    margin: '12px 0 22px',
};

export const formStyle = {
    display: 'flex', flexDirection: 'column', gap: 14,
};

export const inputStyle = {
    width: '100%',
    background: M.cream,
    border: BORDER,
    color: M.black,
    padding: '12px 14px',
    fontSize: 15,
    fontWeight: 600,
    outline: 'none',
    boxShadow: SHADOW_MD,
    fontFamily: FONT,
    boxSizing: 'border-box',
};

export const labelStyle = {
    fontSize: 11, letterSpacing: 2, fontWeight: 900,
};

export const linkStyle = {
    color: M.black,
    textDecoration: 'underline',
    fontWeight: 900,
};

export const forgotLinkStyle = {
    fontSize: 11, fontWeight: 700, color: M.black, opacity: 0.6,
    textDecoration: 'underline',
};

export const hintStyle = {
    fontSize: 11, fontWeight: 700, opacity: 0.5, marginTop: 14,
    padding: 10, border: `1.5px dashed ${M.black}`,
    textAlign: 'center', lineHeight: 1.5,
};
