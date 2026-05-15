import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Confetti, MBtn } from './primitives';
import { M, FONT, BORDER, BORDER_THIN, SHADOW_SM } from './theme';
import { UserMenu } from './UserMenu';
import { useMe } from '../auth/useMe';

const TABS = [
    { id: 'overview', path: '/dashboard/overview' },
    { id: 'apps', path: '/dashboard/apps' },
    { id: 'funnels', path: '/dashboard/funnel' },
    { id: 'retention', path: '/dashboard/retention' },
    { id: 'events', path: '/dashboard/events' },
    { id: 'ask', path: '/ai/ask' },
];

const ADMIN_TAB = { id: 'admin', path: '/dashboard/admin' };

function activeIdFromPath(pathname) {
    const found = TABS.find(t => pathname.startsWith(t.path));
    return found?.id;
}

export function MShell() {
    const { pathname } = useLocation();
    const { isAdmin } = useMe();
    const tabs = isAdmin ? [...TABS, ADMIN_TAB] : TABS;
    const active = tabs.find(t => pathname.startsWith(t.path))?.id;
    const seed = tabs.findIndex(t => t.id === active) + 1;

    return (
        <div
            style={{
                minHeight: '100vh',
                background: M.cream,
                fontFamily: FONT,
                color: M.black,
                position: 'relative',
            }}
        >
            <div style={{ position: 'absolute', inset: 0, height: 760, pointerEvents: 'none' }}>
                <Confetti seed={seed || 1} />
            </div>
            <header
                style={{
                    position: 'relative',
                    zIndex: 2,
                    padding: '18px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    borderBottom: BORDER,
                    background: M.cream,
                }}
            >
                <Link
                    to="/dashboard/overview"
                    style={{
                        fontSize: 28,
                        fontWeight: 900,
                        letterSpacing: -1,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        textDecoration: 'none',
                        color: M.black,
                    }}
                >
                    <span
                        style={{
                            display: 'inline-block',
                            width: 22,
                            height: 22,
                            background: M.pink,
                            border: BORDER_THIN,
                            transform: 'rotate(12deg)',
                        }}
                    />
                    <span
                        style={{
                            background: M.yellow,
                            padding: '0 8px',
                            border: BORDER_THIN,
                            boxShadow: SHADOW_SM,
                        }}
                    >
                        FLOWLY
                    </span>
                </Link>
                <nav style={{ display: 'flex', gap: 4, marginLeft: 24 }}>
                    {tabs.map(t => (
                        <NavLink
                            key={t.id}
                            to={t.path}
                            style={({ isActive }) => ({
                                padding: '6px 12px',
                                fontSize: 12,
                                letterSpacing: 1.5,
                                fontWeight: 700,
                                border: BORDER_THIN,
                                background: isActive ? M.teal : M.cream,
                                color: M.black,
                                textTransform: 'uppercase',
                                boxShadow: isActive ? SHADOW_SM : 'none',
                                transform: isActive ? 'translate(-1px,-1px)' : 'none',
                                textDecoration: 'none',
                            })}
                        >
                            {t.id}
                        </NavLink>
                    ))}
                </nav>
                <div style={{ flex: 1 }} />
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2 }}>LAST 14 DAYS</span>
                    <Link
                        to="/designs"
                        title="Switch between current design and exploration variants"
                        style={{
                            display: 'inline-block',
                            background: pathname.startsWith('/designs') ? M.yellow : M.lilac,
                            color: M.black,
                            border: BORDER_THIN,
                            padding: '6px 12px',
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: 1,
                            boxShadow: SHADOW_SM,
                            fontFamily: FONT,
                            textDecoration: 'none',
                        }}
                    >
                        🎨 DESIGNS
                    </Link>
                    <MBtn sm bg={M.pink} color={M.cream}>⌘K ASK</MBtn>
                    <UserMenu />
                </div>
            </header>
            <main
                style={{
                    position: 'relative',
                    zIndex: 1,
                    maxWidth: 1280,
                    margin: '0 auto',
                    padding: '22px 28px 60px',
                }}
            >
                <Outlet />
            </main>
        </div>
    );
}
