import { authHeaders } from 'flowly_shell/auth';

export async function apiFetch(url, init = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...(await authHeaders()),
        ...(init.headers || {}),
    };
    const res = await fetch(url, { ...init, headers });
    if (!res.ok) {
        const body = await res.text().catch(() => '');
        const err = new Error(`${init.method ?? 'GET'} ${url} → ${res.status}${body ? ` · ${body}` : ''}`);
        err.status = res.status;
        throw err;
    }
    if (res.status === 204) return null;
    const ct = res.headers.get('content-type') || '';
    return ct.includes('application/json') ? res.json() : res.text();
}

export const apiGet  = (url) => apiFetch(url);
export const apiPost = (url, body) => apiFetch(url, { method: 'POST', body: JSON.stringify(body ?? {}) });
export const apiPatch = (url, body) => apiFetch(url, { method: 'PATCH', body: JSON.stringify(body ?? {}) });
export const apiDelete = (url) => apiFetch(url, { method: 'DELETE' });
