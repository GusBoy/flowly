import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { M, FONT, FONT_UI, BORDER, BORDER_HAIR } from './theme';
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
                    width: 32, height: 32,
                    background: open ? M.black : 'transparent',
                    color: open ? M.white : M.black,
                    border: `1px solid ${M.black}`,
                    borderRadius: 0,
                    fontSize: 12,
                    fontWeight: 600,
                    fontFamily: FONT_UI,
                    display: 'grid', placeItems: 'center',
                    cursor: 'pointer',
                }}
            >
                {initial}
            </button>

            {open && (
                <div
                    role="menu"
                    style={{
                        position: 'absolute',
                        top: 'calc(100% + 6px)',
                        right: 0,
                        minWidth: 240,
                        background: M.white,
                        border: BORDER,
                        zIndex: 100,
                        fontFamily: FONT_UI,
                    }}
                >
                    <div style={{ padding: '14px 16px' }}>
                        <div style={{
                            fontSize: 13, fontWeight: 600, wordBreak: 'break-all',
                            fontFamily: FONT, color: M.black,
                        }}>
                            {email}
                        </div>
                        <div style={{
                            marginTop: 4, fontSize: 10, letterSpacing: 2, fontWeight: 700,
                            color: M.red, textTransform: 'uppercase',
                        }}>
                            {role} · EDITORIAL EDITION
                        </div>
                    </div>
                    <div style={{ borderTop: BORDER_HAIR }} />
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
                background: hover && !disabled ? M.cream : M.white,
                border: 'none',
                borderTop: BORDER_HAIR,
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.4 : 1,
                fontFamily: FONT_UI,
                fontSize: 12,
                letterSpacing: 1,
                fontWeight: 600,
                textTransform: 'uppercase',
                textAlign: 'left',
                color: M.black,
            }}
        >
            <span style={{ fontSize: 14, width: 18, color: hover && !disabled ? M.red : M.black }}>{icon}</span>
            <span>{children}</span>
        </button>
    );
}
