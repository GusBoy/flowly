import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './memphis/memphis.css';
import { msalInstance, ENTRA_CONFIGURED } from './auth/msalConfig';
import App from './App.jsx';

async function mount() {
    if (ENTRA_CONFIGURED) {
        // MSAL requires initialize() before any API call or MsalProvider mount
        await msalInstance.initialize();
    }
    createRoot(document.getElementById('root')).render(
        <StrictMode>
            <App />
        </StrictMode>
    );
}

mount();
