import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MsalProvider } from '@azure/msal-react';
import { AuthProvider, RequireAuth } from './auth/AuthContext';
import { msalInstance, ENTRA_CONFIGURED } from './auth/msalConfig';
import { MShell } from './memphis/MShell';
import { Tag, M } from './memphis/index';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DesignsPage from './pages/DesignsPage';

const DashboardRoutes = lazy(() => import('flowly_dashboard/Routes'));
const AiRoutes = lazy(() => import('flowly_ai/Routes'));

function RemoteFallback() {
    return (
        <div style={{ padding: 32 }}>
            <Tag bg={M.black} color={M.yellow}>LOADING REMOTE…</Tag>
        </div>
    );
}

function AppShell() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />
                    <Route
                        element={
                            <RequireAuth>
                                <MShell />
                            </RequireAuth>
                        }
                    >
                        <Route index element={<Navigate to="/dashboard/overview" replace />} />
                        <Route
                            path="/dashboard/*"
                            element={
                                <Suspense fallback={<RemoteFallback />}>
                                    <DashboardRoutes />
                                </Suspense>
                            }
                        />
                        <Route
                            path="/ai/*"
                            element={
                                <Suspense fallback={<RemoteFallback />}>
                                    <AiRoutes />
                                </Suspense>
                            }
                        />
                        <Route path="/designs" element={<DesignsPage />} />
                    </Route>
                    <Route path="*" element={<Navigate to="/dashboard/overview" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default function App() {
    if (ENTRA_CONFIGURED) {
        return <MsalProvider instance={msalInstance}><AppShell /></MsalProvider>;
    }
    // DevAuthHandler mode: no MSAL needed, backend accepts unauthenticated requests in dev
    return <AppShell />;
}
