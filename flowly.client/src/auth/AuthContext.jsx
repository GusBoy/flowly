import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useMsal, useIsAuthenticated } from '@azure/msal-react';
import { InteractionRequiredAuthError } from '@azure/msal-browser';
import { msalInstance, loginRequest, apiScope, ENTRA_CONFIGURED } from './msalConfig';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const { instance, accounts } = useMsal();
    const isAuthenticated = useIsAuthenticated();
    const [synced, setSynced] = useState(false);

    const email = accounts[0]?.username
                ?? accounts[0]?.idTokenClaims?.email
                ?? null;

    const signIn = useCallback(async () => {
        await instance.loginPopup(loginRequest);
    }, [instance]);

    const signOut = useCallback(async () => {
        await instance.logoutPopup({
            account: accounts[0] ?? null,
            postLogoutRedirectUri: window.location.origin + '/login',
        });
    }, [instance, accounts]);

    // Fire POST /auth/sync once per session after Entra login to upsert the user record
    useEffect(() => {
        if (!isAuthenticated || synced) return;
        authHeaders().then(headers => {
            if (!headers.Authorization) return;
            fetch('/auth/sync', { method: 'POST', headers })
                .then(r => { if (r.ok) setSynced(true); })
                .catch(() => {});
        });
    }, [isAuthenticated, synced]);

    const value = useMemo(() => ({
        email,
        isAuthenticated,
        signIn,
        signOut,
    }), [email, isAuthenticated, signIn, signOut]);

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

// Returns { Authorization: 'Bearer <token>' } for API calls.
// Uses MSAL acquireTokenSilent — refreshes the token transparently when expired.
export async function authHeaders() {
    if (!ENTRA_CONFIGURED) {
        // DevAuthHandler mode: no token needed, backend accepts any request in dev
        return {};
    }

    const account = msalInstance.getAllAccounts()[0];
    if (!account) return {};

    const request = { account, scopes: [apiScope].filter(Boolean) };

    try {
        const result = await msalInstance.acquireTokenSilent(request);
        return { Authorization: `Bearer ${result.accessToken}` };
    } catch (err) {
        if (err instanceof InteractionRequiredAuthError) {
            const result = await msalInstance.acquireTokenPopup(request);
            return { Authorization: `Bearer ${result.accessToken}` };
        }
        return {};
    }
}
