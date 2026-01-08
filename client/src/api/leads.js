import api from './client';

export const fetchLeads = (params = {}) => api.get('/leads', { params });
export const fetchLead = (id) => api.get(`/leads/${id}`);
export const createLead = (payload) => api.post('/leads', payload);
export const updateLead = (id, payload) => api.put(`/leads/${id}`, payload);
export const deleteLead = (id) => api.delete(`/leads/${id}`);
export const updateLeadStatus = (id, payload) => api.put(`/leads/${id}/status`, payload);
export const addLeadActivity = (id, payload) => api.post(`/leads/${id}/activities`, payload);

