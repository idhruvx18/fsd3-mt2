import { request } from './event.service.js';

export const getRegistrations = () => request('/registrations');
export const addRegistration = (data) => request('/registrations', { method: 'POST', body: JSON.stringify(data) });
