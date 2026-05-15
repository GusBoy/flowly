import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { M } from '../memphis/theme';
import { MBtn, Tag } from '../memphis/primitives';
import { useAuth } from '../auth/AuthContext';
import { GOOGLE_CONFIGURED } from '../auth/googleConfig';
import {
    AuthLayout, Field, Separator, ErrorBox, BottomLink,
    inputStyle, titleStyle, formStyle, linkStyle, hintStyle,
} from './LoginPage';

export default function SignupPage() {
    const { signUpWithEmail, signInWithGoogle } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const redirectTo = location.state?.from?.pathname ?? '/dashboard/overview';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function submit(e) {
        e.preventDefault();
        setError('');
        if (password !== confirm) {
            setError('Passwords do not match');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        setLoading(true);
        try {
            await signUpWithEmail(email, password);
            navigate(redirectTo, { replace: true });
        } catch (err) {
            setError(err.message || 'Could not create account');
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
            setError(err.message || 'Google sign-up failed');
        } finally {
            setLoading(false);
        }
    }

    return (
        <AuthLayout>
            <Tag bg={M.pink} color={M.cream} rot={-1.5}>SIGN UP FREE</Tag>
            <h2 style={titleStyle}>create your account</h2>

            <form onSubmit={submit} style={formStyle}>
                <Field label="EMAIL">
                    <input
                        type="email" value={email} onChange={e => setEmail(e.target.value)}
                        placeholder="you@studio.dev" required autoFocus
                        style={inputStyle}
                    />
                </Field>
                <Field label="PASSWORD">
                    <input
                        type="password" value={password} onChange={e => setPassword(e.target.value)}
                        placeholder="at least 6 characters" required minLength={6}
                        style={inputStyle}
                    />
                </Field>
                <Field label="CONFIRM PASSWORD">
                    <input
                        type="password" value={confirm} onChange={e => setConfirm(e.target.value)}
                        placeholder="••••••••" required minLength={6}
                        style={inputStyle}
                    />
                </Field>

                <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.65, lineHeight: 1.5 }}>
                    By signing up, you agree to the{' '}
                    <a href="#terms" style={linkStyle} onClick={e => { e.preventDefault(); alert('Terms placeholder'); }}>Terms</a>
                    {' '}and{' '}
                    <a href="#privacy" style={linkStyle} onClick={e => { e.preventDefault(); alert('Privacy placeholder'); }}>Privacy</a>.
                </div>

                {error && <ErrorBox>{error}</ErrorBox>}
                <MBtn as="button" type="submit" disabled={loading}
                      bg={M.pink} color={M.cream}
                      style={{ marginTop: 6, width: '100%', fontSize: 14, letterSpacing: 2, opacity: loading ? 0.5 : 1 }}>
                    {loading ? 'creating…' : '✦ create account'}
                </MBtn>
            </form>

            {GOOGLE_CONFIGURED ? (
                <>
                    <Separator />
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <GoogleLogin
                            onSuccess={onGoogleSuccess}
                            onError={() => setError('Google sign-up cancelled')}
                            theme="filled_black"
                            size="large"
                            text="signup_with"
                            shape="rectangular"
                        />
                    </div>
                </>
            ) : (
                <div style={hintStyle}>
                    Google sign-up disabled — ask admin to set <code>VITE_GOOGLE_CLIENT_ID</code>
                </div>
            )}

            <BottomLink>
                Already have an account?{' '}
                <Link to="/login" style={linkStyle}>Log in</Link>
            </BottomLink>
        </AuthLayout>
    );
}
