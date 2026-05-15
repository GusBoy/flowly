import { useState } from 'react';
import { Tag, MBtn, M } from 'flowly_shell/design';
import Modal, { inputStyle, labelStyle } from './Modal';
import { createApp } from '../api/apps';

const KEY_REGEX = /^[a-z][a-z0-9_]{1,31}$/;

export default function AddAppModal({ onClose, onCreated }) {
    const [name, setName] = useState('');
    const [key, setKey] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function submit(e) {
        e.preventDefault();
        setError('');
        if (!KEY_REGEX.test(key)) {
            setError('Key must match ^[a-z][a-z0-9_]{1,31}$');
            return;
        }
        setLoading(true);
        try {
            const created = await createApp(key, name);
            onCreated?.(created);
        } catch (err) {
            setError(String(err.message || err));
        } finally {
            setLoading(false);
        }
    }

    return (
        <Modal onClose={onClose}>
            <Tag bg={M.yellow} rot={-1.5}>NEW APP</Tag>
            <h2 style={{ fontSize: 32, fontWeight: 900, letterSpacing: -1, margin: '14px 0 18px' }}>
                connect a new app
            </h2>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <label style={labelStyle}>
                    NAME
                    <input
                        type="text" value={name} onChange={e => setName(e.target.value)}
                        placeholder="CLIPMIND" required autoFocus
                        style={{ ...inputStyle, marginTop: 6 }}
                    />
                </label>
                <label style={labelStyle}>
                    KEY · slug
                    <input
                        type="text" value={key} onChange={e => setKey(e.target.value.toLowerCase())}
                        placeholder="clipmind" required
                        style={{ ...inputStyle, marginTop: 6, fontFamily: 'monospace' }}
                    />
                    <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.6, marginTop: 4 }}>
                        lowercase, digits and underscores. starts with a letter. 2–32 chars.
                    </div>
                </label>
                {error && (
                    <div style={{ background: M.pink, color: M.cream, padding: '8px 12px', fontSize: 13, fontWeight: 700 }}>
                        {error}
                    </div>
                )}
                <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                    <MBtn type="button" onClick={onClose} bg={M.cream} color={M.black}>cancel</MBtn>
                    <div style={{ flex: 1 }} />
                    <MBtn as="button" type="submit" disabled={loading} bg={M.black} color={M.yellow}>
                        {loading ? 'creating…' : 'create app'}
                    </MBtn>
                </div>
            </form>
        </Modal>
    );
}
