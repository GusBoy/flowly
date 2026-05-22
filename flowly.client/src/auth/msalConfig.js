import { PublicClientApplication, LogLevel } from '@azure/msal-browser';

const tenantId        = import.meta.env.VITE_ENTRA_TENANT_ID || '';
const spaClientId     = import.meta.env.VITE_ENTRA_SPA_CLIENT_ID || '';
const authorityDomain = import.meta.env.VITE_ENTRA_AUTHORITY_DOMAIN || '';
export const apiScope = import.meta.env.VITE_ENTRA_API_SCOPE || '';

export const ENTRA_CONFIGURED = !!(tenantId && spaClientId && authorityDomain);

const msalConfig = {
    auth: {
        clientId:    spaClientId,
        // For Entra External ID (CIAM) the authority uses the custom ciamlogin.com domain,
        // not login.microsoftonline.com
        authority:   `https://${authorityDomain}/${tenantId}`,
        knownAuthorities: [authorityDomain],  // required — MSAL rejects unknown authorities
        redirectUri: typeof window !== 'undefined' ? window.location.origin : '/',
        postLogoutRedirectUri: typeof window !== 'undefined'
            ? window.location.origin + '/login'
            : '/login',
    },
    cache: {
        cacheLocation: 'sessionStorage',   // sessionStorage: better XSS isolation than localStorage
        storeAuthStateInCookie: false,
    },
    system: {
        loggerOptions: {
            loggerCallback(level, message, containsPii) {
                if (containsPii) return;
                if (level === LogLevel.Error) console.error('[MSAL]', message);
                if (level === LogLevel.Warning) console.warn('[MSAL]', message);
            },
            logLevel: LogLevel.Warning,
        },
    },
};

export const msalInstance = new PublicClientApplication(msalConfig);

export const loginRequest = {
    scopes: ['openid', 'profile', 'email', apiScope].filter(Boolean),
};
