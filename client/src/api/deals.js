import api from './client';

export const fetchDeals = (params = {}) => api.get('/deals', { params });
export const createDeal = (payload) => api.post('/deals', payload);
export const updateDeal = (id, payload) => api.put(`/deals/${id}`, payload);
export const deleteDeal = (id) => api.delete(`/deals/${id}`);
export const addDealActivity = (id, payload) => api.post(`/deals/${id}/activities`, payload);

