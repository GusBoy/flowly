import { apiGet, apiPost, apiPatch, apiDelete } from './client';

export const listApps        = ()              => apiGet('/v1/apps/');
export const getApp          = (key)           => apiGet(`/v1/apps/${key}`);
export const createApp       = (key, name)     => apiPost('/v1/apps/', { key, name });
export const updateApp       = (key, name)     => apiPatch(`/v1/apps/${key}`, { name });
export const deleteApp       = (key)           => apiDelete(`/v1/apps/${key}`);
export const rotateToken     = (key)           => apiPost(`/v1/apps/${key}/rotate-token`);

export const listMembers     = (key)           => apiGet(`/v1/apps/${key}/members`);
export const addMember       = (key, email, role) => apiPost(`/v1/apps/${key}/members`, { email, role });
export const updateMember    = (key, userId, role) => apiPatch(`/v1/apps/${key}/members/${userId}`, { role });
export const removeMember    = (key, userId)   => apiDelete(`/v1/apps/${key}/members/${userId}`);
