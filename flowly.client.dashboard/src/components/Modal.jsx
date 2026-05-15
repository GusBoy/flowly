import { useEffect } from 'react';
import { M, BORDER, SHADOW } from 'flowly_shell/design';

export default function Modal({ children, onClose }) {
    useEffect(() => {
        function onKey(e) { if (e.key === 'Escape') onClose?.(); }
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    return (
        <div
            onClick={onClose}
            style={{
                position: 'fixed', inset: 0, zIndex: 1000,
                background: 'rgba(0,0,0,0.4)',
                display: 'grid', placeItems: 'center',
                padding: 24,
            }}
        >
            <div
                onClick={e => e.stopPropagation()}
                style={{
                    background: M.cream,
                    border: BORDER,
                    boxShadow: SHADOW,
                    padding: 24,
                    width: '100%', maxWidth: 480,
                    transform: 'rotate(-0.3deg)',
                }}
            >
                {children}
            </div>
        </div>
    );
}

export const inputStyle = {
    width: '100%',
    background: 'white',
    border: BORDER,
    color: M.black,
    padding: '10px 12px',
    fontSize: 14,
    fontWeight: 600,
    outline: 'none',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
};

export const labelStyle = { fontSize: 11, letterSpacing: 2, fontWeight: 900 };
