import { useEffect, useState } from 'react';
import { MCard, Tag, M, BORDER_THIN } from 'flowly_shell/design';
import { listUsers, setUserRole } from '../api/admin';
import { useMe } from '../hooks/useMe';

const ROLES = ['Member', 'Admin', 'Owner'];

export default function AdminPage() {
    const { me, isAdmin, isOwner } = useMe();
    const [users, setUsers] = useState(null);
    const [error, setError] = useState(null);
    const [tick, setTick] = useState(0);

    useEffect(() => {
        let cancelled = false;
        listUsers()
            .then(d => { if (!cancelled) setUsers(d); })
            .catch(e => { if (!cancelled) setError(e); });
        return () => { cancelled = true; };
    }, [tick]);

    async function changeRole(userId, role) {
        try {
            await setUserRole(userId, role);
            setTick(t => t + 1);
        } catch (e) {
            alert(e.message);
        }
    }

    if (!me) return <Tag bg={M.black} color={M.yellow}>LOADING…</Tag>;
    if (!isAdmin) return <Tag bg={M.pink} color={M.cream}>FORBIDDEN · Owner or Admin only</Tag>;
    if (error) return <Tag bg={M.pink} color={M.cream}>ERROR · {String(error.message)}</Tag>;
    if (!users) return <Tag bg={M.black} color={M.yellow}>LOADING…</Tag>;

    return (
        <>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <h1 style={{ fontSize: 60, fontWeight: 900, letterSpacing: -2, lineHeight: 1, margin: 0 }}>
                    admin <span style={{ color: M.pink }}>·</span>{' '}
                    <span style={{ fontStyle: 'italic', opacity: 0.4 }}>users &amp; roles</span>
                </h1>
                <Tag bg={M.yellow} rot={2}>{users.length} USERS</Tag>
            </div>

            <MCard bg={M.cream} rot={-0.2} style={{ marginTop: 22 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                        <tr style={{ textAlign: 'left', fontSize: 11, letterSpacing: 2, opacity: 0.6 }}>
                            <th style={th}>EMAIL</th>
                            <th style={th}>ROLE</th>
                            <th style={th}>APPS</th>
                            <th style={th}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => {
                            const isSelf = u.id === me.id;
                            const isTargetOwner = u.globalRole === 'Owner';
                            return (
                                <tr key={u.id} style={{ borderTop: `1.5px dashed ${M.black}` }}>
                                    <td style={td}>
                                        {u.email || <span style={{ opacity: 0.5 }}>{u.id}</span>}
                                        {isSelf && <Tag bg={M.lilac} rot={0}>YOU</Tag>}
                                    </td>
                                    <td style={td}>
                                        <select
                                            value={u.globalRole}
                                            disabled={isSelf || (isTargetOwner && !isOwner)}
                                            onChange={e => changeRole(u.id, e.target.value)}
                                            style={selectStyle}
                                        >
                                            {ROLES.map(r => {
                                                if (r === 'Owner' && !isOwner) return null;
                                                return <option key={r} value={r}>{r}</option>;
                                            })}
                                        </select>
                                    </td>
                                    <td style={td}>{u.appCount}</td>
                                    <td style={td} />
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </MCard>
        </>
    );
}

const th = { padding: '8px' };
const td = { padding: '10px 8px' };
const selectStyle = { padding: '4px 8px', fontSize: 13, fontWeight: 700, border: BORDER_THIN, background: M.cream, fontFamily: 'inherit' };
