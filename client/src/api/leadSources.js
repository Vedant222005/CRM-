import api from './client';

export const fetchLeadSources = () => api.get('/lead-sources');
export const createLeadSource = (data) => api.post('/lead-sources', data);

