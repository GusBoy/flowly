import { useState } from 'react';
import { Tag, MBtn, M, BORDER_THIN } from 'flowly_shell/design';
import Modal from './Modal';

export default function TokenRevealModal({ appKey, token, onClose }) {
    const [copied, setCopied] = useState(false);

    async function copy() {
        try {
            await navigator.clipboard.writeText(token);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // ignore
        }
    }

    return (
        <Modal onClose={onClose}>
            <Tag bg={M.pink} color={M.cream} rot={-1.5}>SAVE THIS TOKEN</Tag>
            <h2 style={{ fontSize: 28, fontWeight: 900, letterSpacing: -1, margin: '14px 0 6px' }}>
                {appKey}
            </h2>
            <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.6, marginBottom: 18 }}>
                Shown only once. Copy it now — you won't see it again.
            </div>
            <div
                style={{
                    background: M.black,
                    color: M.yellow,
                    padding: 14,
                    fontFamily: 'monospace',
                    fontSize: 14,
                    fontWeight: 700,
                    wordBreak: 'break-all',
                    border: BORDER_THIN,
                    marginBottom: 14,
                }}
            >
                {token}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
                <MBtn type="button" onClick={copy} bg={M.yellow} color={M.black}>
                    {copied ? '✓ copied' : '⎘ copy'}
                </MBtn>
                <div style={{ flex: 1 }} />
                <MBtn type="button" onClick={onClose} bg={M.black} color={M.cream}>i saved it</MBtn>
            </div>
        </Modal>
    );
}
