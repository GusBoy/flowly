import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { M, FONT, FONT_UI, BORDER, BORDER_HAIR } from './theme';
import { UserMenu } from './UserMenu';
import { useMe } from '../auth/useMe';

const TABS = [
    { id: 'overview',  path: '/dashboard/overview' },
    { id: 'apps',      path: '/dashboard/apps' },
    { id: 'funnels',   path: '/dashboard/funnel' },
    { id: 'retention', path: '/dashboard/retention' },
    { id: 'events',    path: '/dashboard/events' },
    { id: 'ask',       path: '/ai/ask' },
];

const ADMIN_TAB = { id: 'admin', path: '/dashboard/admin' };

function formatDate() {
    const d = new Date();
    const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    const t = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    return `${months[d.getMonth()]} ${d.getDate()} ${d.getFullYear()} · ${t}`;
}

export function MShell() {
    const { pathname } = useLocation();
    const { isAdmin } = useMe();
    const tabs = isAdmin ? [...TABS, ADMIN_TAB] : TABS;

    return (
        <div style={{
            minHeight: '100vh',
            background: M.cream,
            fontFamily: FONT,
            color: M.black,
        }}>
            <header style={{
                padding: '14px 40px',
                borderBottom: BORDER,
                display: 'flex',
                alignItems: 'baseline',
                gap: 22,
                fontFamily: FONT_UI,
                background: M.cream,
            }}>
                <Link to="/dashboard/overview" style={{
                    fontFamily: FONT,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: -0.3,
                    color: M.black,
                    textDecoration: 'none',
                }}>
                    Flowly
                </Link>

                <nav style={{ display: 'flex', gap: 20, flex: 1, marginLeft: 12 }}>
                    {tabs.map(t => (
                        <NavLink
                            key={t.id}
                            to={t.path}
                            style={({ isActive }) => ({
                                fontSize: 12,
                                letterSpacing: 1.2,
                                textTransform: 'uppercase',
                                color: isActive ? M.black : `${M.black}99`,
                                fontWeight: isActive ? 600 : 400,
                                paddingBottom: 4,
                                borderBottom: isActive ? `2px solid ${M.red}` : '2px solid transparent',
                                textDecoration: 'none',
                            })}
                        >
                            {t.id}
                        </NavLink>
                    ))}
                </nav>

                <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
                    <Link
                        to="/designs"
                        title="Design gallery"
                        style={{
                            fontSize: 11,
                            letterSpacing: 1.5,
                            textTransform: 'uppercase',
                            color: pathname.startsWith('/designs') ? M.red : `${M.black}99`,
                            fontWeight: 600,
                            textDecoration: 'none',
                        }}
                    >
                        designs
                    </Link>
                    <span style={{
                        fontSize: 11,
                        letterSpacing: 1,
                        opacity: 0.6,
                    }}>
                        {formatDate()}
                    </span>
                    <UserMenu />
                </div>
            </header>

            <main style={{
                maxWidth: 1200,
                margin: '0 auto',
                padding: '32px 40px 60px',
            }}>
                <Outlet />
            </main>
        </div>
    );
}
