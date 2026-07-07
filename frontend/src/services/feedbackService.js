import api from './api';

export const submitFeedback = (payload) => api.post('/feedback', payload).then((r) => r.data);
export const getFeedback = (complaintId) => api.get(`/feedback/${complaintId}`).then((r) => r.data);
export const getAllFeedback = () => api.get('/feedback/all').then((r) => r.data);
