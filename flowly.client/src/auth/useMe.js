import { useEffect, useState } from 'react';
import { authHeaders } from './AuthContext';

let cached = null;
const subs = new Set();

async function fetchMe() {
    const headers = await authHeaders();
    const res = await fetch('/v1/me/', { headers });
    if (!res.ok) throw new Error(`/v1/me → ${res.status}`);
    return res.json();
}

export function useMe() {
    const [me, setMe] = useState(cached);
    useEffect(() => {
        let cancelled = false;
        function notify(v) { if (!cancelled) setMe(v); }
        subs.add(notify);
        if (cached === null) {
            fetchMe()
                .then(data => { cached = data; subs.forEach(s => s(data)); })
                .catch(() => { /* not signed in or backend down */ });
        }
        return () => { cancelled = true; subs.delete(notify); };
    }, []);
    return {
        me,
        isAdmin: me?.globalRole === 'Owner' || me?.globalRole === 'Admin',
        isOwner: me?.globalRole === 'Owner',
    };
}

export function invalidateMe() {
    cached = null;
    subs.forEach(s => s(null));
}
