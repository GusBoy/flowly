import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { MCard, Tag, MBtn, M, BORDER, BORDER_THIN, SHADOW_SM } from 'flowly_shell/design';
import {
    getApp, updateApp, deleteApp, rotateToken,
    listMembers, updateMember, removeMember,
} from '../api/apps';
import AddMemberModal from '../components/AddMemberModal';
import TokenRevealModal from '../components/TokenRevealModal';

const ROLES = ['Consumer', 'Analyst', 'Admin', 'Owner'];
const ROLE_TO_NUM = { Consumer: 0, Analyst: 1, Admin: 2, Owner: 3 };

export default function AppDetailPage() {
    const { key } = useParams();
    const navigate = useNavigate();
    const [tab, setTab] = useState('overview');
    const [app, setApp] = useState(null);
    const [error, setError] = useState(null);
    const [showAddMember, setShowAddMember] = useState(false);
    const [revealToken, setRevealToken] = useState(null);

    async function reload() {
        try {
            const data = await getApp(key);
            setApp(data);
        } catch (e) {
            setError(e);
        }
    }

    useEffect(() => {
        let cancelled = false;
        getApp(key)
            .then(d => { if (!cancelled) setApp(d); })
            .catch(e => { if (!cancelled) setError(e); });
        return () => { cancelled = true; };
    }, [key]);

    if (error) return <Tag bg={M.pink} color={M.cream}>ERROR · {String(error.message)}</Tag>;
    if (!app) return <Tag bg={M.black} color={M.yellow}>LOADING…</Tag>;

    const myRole = roleName(app.myRole);
    const canEdit = ROLE_TO_NUM[myRole] >= ROLE_TO_NUM.Admin;
    const canDelete = ROLE_TO_NUM[myRole] >= ROLE_TO_NUM.Owner;

    async function handleRename() {
        const next = prompt('New name', app.name);
        if (!next || next === app.name) return;
        await updateApp(key, next);
        await reload();
    }
    async function handleRotate() {
        if (!confirm(`Rotate token for ${key}? Old token stops working immediately.`)) return;
        const fresh = await rotateToken(key);
        setRevealToken(fresh.token);
    }
    async function handleDelete() {
        if (!confirm(`Delete app ${key} and all its data? This cannot be undone.`)) return;
        await deleteApp(key);
        navigate('/dashboard/apps');
    }

    return (
        <>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <Link to="/dashboard/apps" style={{ fontSize: 12, fontWeight: 700, textDecoration: 'none', color: M.black, opacity: 0.6 }}>
                    ← apps
                </Link>
                <h1 style={{ fontSize: 56, fontWeight: 900, letterSpacing: -2, lineHeight: 1, margin: 0 }}>
                    {app.name}
                </h1>
                <Tag bg={M.lilac} rot={1.5}>{myRole}</Tag>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.6, marginTop: 4 }}>
                <code style={{ fontFamily: 'monospace' }}>{app.key}</code> · created {new Date(app.createdAt).toLocaleDateString()} · token …{app.tokenLastFour}
            </div>

            <div style={{ display: 'flex', gap: 6, marginTop: 22 }}>
                <TabButton active={tab === 'overview'} onClick={() => setTab('overview')}>overview</TabButton>
                <TabButton active={tab === 'members'} onClick={() => setTab('members')}>members</TabButton>
            </div>

            {tab === 'overview' && (
                <MCard bg={M.cream} rot={-0.3} style={{ marginTop: 18 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.6 }}>
                        Send events to this app from your SDK:
                    </div>
                    <pre style={preStyle}>
{`POST /v1/events
Content-Type: application/json

{
  "projectToken": "flw_… (use ROTATE TOKEN above to get a fresh one)",
  "batch": [
    { "eventName": "signup", "userId": "u1" }
  ]
}`}
                    </pre>
                    <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
                        {canEdit && <MBtn sm bg={M.yellow} onClick={handleRename}>rename</MBtn>}
                        {canEdit && <MBtn sm bg={M.teal} onClick={handleRotate}>rotate token</MBtn>}
                        {canDelete && <MBtn sm bg={M.pink} color={M.cream} onClick={handleDelete}>delete app</MBtn>}
                    </div>
                </MCard>
            )}

            {tab === 'members' && (
                <MembersTab appKey={key} canManage={canEdit} onAdd={() => setShowAddMember(true)} />
            )}

            {showAddMember && (
                <AddMemberModal
                    appKey={key}
                    onClose={() => setShowAddMember(false)}
                    onAdded={() => { setShowAddMember(false); /* MembersTab refetches */ }}
                />
            )}
            {revealToken && (
                <TokenRevealModal appKey={key} token={revealToken} onClose={() => { setRevealToken(null); reload(); }} />
            )}
        </>
    );
}

function MembersTab({ appKey, canManage, onAdd }) {
    const [members, setMembers] = useState(null);
    const [error, setError] = useState(null);
    const [tick, setTick] = useState(0);

    useEffect(() => {
        let cancelled = false;
        listMembers(appKey)
            .then(d => { if (!cancelled) setMembers(d); })
            .catch(e => { if (!cancelled) setError(e); });
        return () => { cancelled = true; };
    }, [appKey, tick]);

    async function changeRole(userId, role) {
        await updateMember(appKey, userId, role);
        setTick(t => t + 1);
    }
    async function remove(userId) {
        if (!confirm('Remove this member?')) return;
        await removeMember(appKey, userId);
        setTick(t => t + 1);
    }

    if (error) return <Tag bg={M.pink} color={M.cream}>ERROR · {String(error.message)}</Tag>;
    if (!members) return <Tag bg={M.black} color={M.yellow}>LOADING…</Tag>;

    return (
        <MCard bg={M.white} rot={0.2} style={{ marginTop: 18 }}>
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <Tag bg={M.teal} rot={-1}>MEMBERS · {members.length}</Tag>
                <div style={{ flex: 1 }} />
                {canManage && <MBtn sm bg={M.black} color={M.yellow} onClick={onAdd}>+ add member</MBtn>}
            </div>
            <table style={{ width: '100%', marginTop: 14, borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                    <tr style={{ textAlign: 'left', fontSize: 11, letterSpacing: 2, opacity: 0.6 }}>
                        <th style={th}>EMAIL</th>
                        <th style={th}>ROLE</th>
                        <th style={th}>ADDED</th>
                        <th style={th}></th>
                    </tr>
                </thead>
                <tbody>
                    {members.map(m => (
                        <tr key={m.userId} style={{ borderTop: `1.5px dashed ${M.black}` }}>
                            <td style={td}>{m.email || <span style={{ opacity: 0.5 }}>{m.userId}</span>}</td>
                            <td style={td}>
                                {canManage ? (
                                    <select
                                        value={m.role}
                                        onChange={e => changeRole(m.userId, e.target.value)}
                                        style={selectStyle}
                                    >
                                        {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                                    </select>
                                ) : (
                                    <Tag bg={M.lilac} rot={0}>{roleName(m.role)}</Tag>
                                )}
                            </td>
                            <td style={td}>{new Date(m.addedAt).toLocaleDateString()}</td>
                            <td style={{ ...td, textAlign: 'right' }}>
                                {canManage && (
                                    <button onClick={() => remove(m.userId)} style={removeBtn}>remove</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </MCard>
    );
}

function TabButton({ active, onClick, children }) {
    return (
        <button
            onClick={onClick}
            style={{
                padding: '8px 16px',
                fontSize: 12,
                letterSpacing: 2,
                fontWeight: 800,
                textTransform: 'uppercase',
                border: BORDER_THIN,
                background: active ? M.black : M.cream,
                color: active ? M.yellow : M.black,
                boxShadow: active ? SHADOW_SM : 'none',
                transform: active ? 'translate(-1px,-1px)' : 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
            }}
        >
            {children}
        </button>
    );
}

function roleName(r) {
    if (typeof r === 'string') return r;
    return ROLES[r] ?? 'Consumer';
}

const th = { padding: '6px 8px', fontWeight: 900 };
const td = { padding: '8px' };
const selectStyle = { padding: '4px 8px', fontSize: 13, fontWeight: 700, border: BORDER_THIN, background: M.cream, fontFamily: 'inherit' };
const removeBtn = { background: 'transparent', border: 'none', color: M.pink, fontSize: 12, fontWeight: 700, letterSpacing: 1.5, cursor: 'pointer', textTransform: 'uppercase' };
const preStyle = { background: M.black, color: M.yellow, padding: 14, fontSize: 12, fontFamily: 'monospace', overflowX: 'auto', marginTop: 14, border: BORDER };
