import { useState } from 'react';
import { Tag, MBtn, M } from 'flowly_shell/design';
import Modal, { inputStyle, labelStyle } from './Modal';
import { addMember } from '../api/apps';

const ROLES = ['Consumer', 'Analyst', 'Admin', 'Owner'];

export default function AddMemberModal({ appKey, onClose, onAdded }) {
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('Analyst');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function submit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const added = await addMember(appKey, email.trim(), role);
            onAdded?.(added);
        } catch (err) {
            setError(String(err.message || err));
        } finally {
            setLoading(false);
        }
    }

    return (
        <Modal onClose={onClose}>
            <Tag bg={M.teal} rot={-1.5}>ADD MEMBER</Tag>
            <h2 style={{ fontSize: 28, fontWeight: 900, letterSpacing: -1, margin: '14px 0 18px' }}>
                share {appKey}
            </h2>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <label style={labelStyle}>
                    EMAIL
                    <input
                        type="email" value={email} onChange={e => setEmail(e.target.value)}
                        placeholder="alice@team.dev" required autoFocus
                        style={{ ...inputStyle, marginTop: 6 }}
                    />
                    <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.6, marginTop: 4 }}>
                        user must have signed in at least once.
                    </div>
                </label>
                <label style={labelStyle}>
                    ROLE
                    <select
                        value={role} onChange={e => setRole(e.target.value)}
                        style={{ ...inputStyle, marginTop: 6 }}
                    >
                        {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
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
                        {loading ? 'adding…' : 'add member'}
                    </MBtn>
                </div>
            </form>
        </Modal>
    );
}
