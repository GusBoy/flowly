import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const STORAGE_KEY_TOKEN = 'flowly.token';
const STORAGE_KEY_EMAIL = 'flowly.email';

const AuthContext = createContext(null);

async function postAuth(path, body) {
    const res = await fetch(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    if (!res.ok) {
        const data = await res.json().catch(() => null);
        const msg = Array.isArray(data) ? data.join(', ') : (data?.title ?? data ?? `HTTP ${res.status}`);
        throw new Error(typeof msg === 'string' ? msg : `HTTP ${res.status}`);
    }
    return res.json();
}

export function AuthProvider({ children }) {
    const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY_TOKEN));
    const [email, setEmail] = useState(() => localStorage.getItem(STORAGE_KEY_EMAIL));

    const persist = useCallback((newToken, newEmail) => {
        localStorage.setItem(STORAGE_KEY_TOKEN, newToken);
        localStorage.setItem(STORAGE_KEY_EMAIL, newEmail);
        setToken(newToken);
        setEmail(newEmail);
    }, []);

    const signInWithEmail = useCallback(async (emailInput, password) => {
        const res = await postAuth('/auth/login', { email: emailInput, password });
        persist(res.token, res.email);
    }, [persist]);

    const signUpWithEmail = useCallback(async (emailInput, password) => {
        const res = await postAuth('/auth/register', { email: emailInput, password });
        persist(res.token, res.email);
    }, [persist]);

    const signInWithGoogle = useCallback(async (googleIdToken) => {
        const res = await postAuth('/auth/google', { idToken: googleIdToken });
        persist(res.token, res.email);
    }, [persist]);

    const signOut = useCallback(async () => {
        localStorage.removeItem(STORAGE_KEY_TOKEN);
        localStorage.removeItem(STORAGE_KEY_EMAIL);
        setToken(null);
        setEmail(null);
    }, []);

    useEffect(() => {
        function onStorage(e) {
            if (e.key === STORAGE_KEY_TOKEN) setToken(e.newValue);
            if (e.key === STORAGE_KEY_EMAIL) setEmail(e.newValue);
        }
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    const value = useMemo(
        () => ({
            email,
            isAuthenticated: !!token,
            signInWithEmail,
            signUpWithEmail,
            signInWithGoogle,
            signOut,
        }),
        [token, email, signInWithEmail, signUpWithEmail, signInWithGoogle, signOut]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}

export function RequireAuth({ children }) {
    const { isAuthenticated } = useAuth();
    const location = useLocation();
    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }
    return children;
}

export async function authHeaders() {
    const token = localStorage.getItem(STORAGE_KEY_TOKEN);
    return token ? { Authorization: `Bearer ${token}` } : {};
}
