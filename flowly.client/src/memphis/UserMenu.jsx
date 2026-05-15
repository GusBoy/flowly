import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { M, FONT, BORDER, BORDER_THIN, SHADOW, SHADOW_SM, SHADOW_MD } from './theme';
import { useAuth } from '../auth/AuthContext';
import { useMe } from '../auth/useMe';

export function UserMenu() {
    const navigate = useNavigate();
    const { email, signOut } = useAuth();
    const { me } = useMe();
    const role = me?.globalRole ?? 'Member';

    const [open, setOpen] = useState(false);
    const wrapperRef = useRef(null);
    const initial = (email?.[0] ?? '·').toUpperCase();

    useEffect(() => {
        if (!open) return;
        function onClick(e) {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false);
        }
        function onKey(e) {
            if (e.key === 'Escape') setOpen(false);
        }
        document.addEventListener('mousedown', onClick);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onClick);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    async function handleSignOut() {
        setOpen(false);
        await signOut();
        navigate('/login', { replace: true });
    }

    return (
        <div ref={wrapperRef} style={{ position: 'relative' }}>
            <button
                onClick={() => setOpen(o => !o)}
                title={email ?? ''}
                aria-haspopup="menu"
                aria-expanded={open}
                style={{
                    width: 36, height: 36,
                    background: open ? M.yellow : M.lilac,
                    border: BORDER_THIN, borderRadius: '50%',
                    fontSize: 14, fontWeight: 900,
                    display: 'grid', placeItems: 'center',
                    boxShadow: SHADOW_SM, cursor: 'pointer',
                    color: M.black, fontFamily: FONT,
                    transform: open ? 'translate(-1px,-1px)' : 'none',
                }}
            >
                {initial}
            </button>

            {open && (
                <div
                    role="menu"
                    style={{
                        position: 'absolute',
                        top: 'calc(100% + 8px)',
                        right: 0,
                        minWidth: 240,
                        background: M.white,
                        border: BORDER,
                        boxShadow: SHADOW,
                        zIndex: 100,
                        fontFamily: FONT,
                        transform: 'rotate(-0.3deg)',
                    }}
                >
                    <div style={{ padding: '14px 16px' }}>
                        <div style={{ fontSize: 14, fontWeight: 800, wordBreak: 'break-all' }}>
                            {email}
                        </div>
                        <div style={{ marginTop: 4, fontSize: 10, letterSpacing: 2, fontWeight: 700, opacity: 0.6 }}>
                            {role.toUpperCase()} · 80S EDITION
                        </div>
                    </div>
                    <div style={{ borderTop: `2px dashed ${M.black}` }} />
                    <MenuItem disabled icon="⚙">Settings</MenuItem>
                    <MenuItem onClick={handleSignOut} icon="↩">Sign out</MenuItem>
                </div>
            )}
        </div>
    );
}

function MenuItem({ icon, children, onClick, disabled }) {
    const [hover, setHover] = useState(false);
    return (
        <button
            type="button"
            role="menuitem"
            disabled={disabled}
            onClick={onClick}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                width: '100%',
                padding: '12px 16px',
                background: hover && !disabled ? M.yellow : M.white,
                border: 'none',
                borderBottom: `1.5px dashed ${M.black}`,
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.4 : 1,
                fontFamily: FONT,
                fontSize: 13,
                fontWeight: 700,
                textAlign: 'left',
                color: M.black,
            }}
        >
            <span style={{ fontSize: 16, width: 20 }}>{icon}</span>
            <span>{children}</span>
        </button>
    );
}
