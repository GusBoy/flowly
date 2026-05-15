import { useEffect, useState } from 'react';
import { apiGet, apiPost } from './client';

function useEndpoint(url) {
    const [state, setState] = useState({ data: null, error: null, loading: true });
    useEffect(() => {
        let cancelled = false;
        setState({ data: null, error: null, loading: true });
        apiGet(url)
            .then(data => { if (!cancelled) setState({ data, error: null, loading: false }); })
            .catch(error => { if (!cancelled) setState({ data: null, error, loading: false }); });
        return () => { cancelled = true; };
    }, [url]);
    return state;
}

export const useOverview = () => useEndpoint('/v1/dashboard/overview');
export const useApps     = () => useEndpoint('/v1/dashboard/apps');
export const useFunnel   = () => useEndpoint('/v1/dashboard/funnel');

export const postAsk = (question) => apiPost('/v1/ask', { question });
