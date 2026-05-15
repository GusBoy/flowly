import { apiGet } from './client';

export const getMe = () => apiGet('/v1/me/');
