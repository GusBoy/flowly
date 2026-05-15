import { apiGet, apiPatch } from './client';

export const listUsers = ()             => apiGet('/v1/admin/users');
export const setUserRole = (userId, role) => apiPatch(`/v1/admin/users/${userId}/role`, { role });
