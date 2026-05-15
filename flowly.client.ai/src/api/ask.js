import { authHeaders } from 'flowly_shell/auth';

export async function postAsk(question) {
    const res = await fetch('/v1/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(await authHeaders()) },
        body: JSON.stringify({ question }),
    });
    if (!res.ok) throw new Error(`POST /v1/ask → ${res.status}`);
    return res.json();
}
