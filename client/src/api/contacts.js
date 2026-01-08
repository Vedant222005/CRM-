import api from './client';

export const createContact = (payload) => api.post('/contacts', payload);
export const updateContact = (id, payload) => api.put(`/contacts/${id}`, payload);
export const deleteContact = (id) => api.delete(`/contacts/${id}`);
export const fetchContacts = (params = {}) => api.get('/contacts', { params });

