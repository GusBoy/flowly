import { useEffect, useState } from 'react';
import { getMe } from '../api/me';

let cachedMe = null;
const subs = new Set();

export function useMe() {
    const [me, setMe] = useState(cachedMe);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;
        function update(value) { if (!cancelled) setMe(value); }
        subs.add(update);

        if (cachedMe === null) {
            getMe()
                .then(data => { cachedMe = data; subs.forEach(s => s(data)); })
                .catch(err => { if (!cancelled) setError(err); });
        }

        return () => { cancelled = true; subs.delete(update); };
    }, []);

    return { me, error, isAdmin: me?.globalRole === 'Owner' || me?.globalRole === 'Admin', isOwner: me?.globalRole === 'Owner' };
}

export function invalidateMe() {
    cachedMe = null;
    subs.forEach(s => s(null));
}
