import api from './api';

export const createComplaint = (payload) => api.post('/complaints', payload).then((r) => r.data);
export const getMyComplaints = () => api.get('/complaints/mine').then((r) => r.data);
export const getAssignedComplaints = () => api.get('/complaints/assigned').then((r) => r.data);
export const getAllComplaints = (params) => api.get('/complaints', { params }).then((r) => r.data);
export const getComplaintById = (id) => api.get(`/complaints/${id}`).then((r) => r.data);
export const updateComplaint = (id, payload) => api.put(`/complaints/${id}`, payload).then((r) => r.data);
export const deleteComplaint = (id) => api.delete(`/complaints/${id}`).then((r) => r.data);
