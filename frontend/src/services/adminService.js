import api from './api';

export const getUsers = (role) => api.get('/admin/users', { params: { role } }).then((r) => r.data);
export const createStaffUser = (payload) => api.post('/admin/users', payload).then((r) => r.data);
export const updateUser = (id, payload) => api.put(`/admin/users/${id}`, payload).then((r) => r.data);
export const deleteUser = (id) => api.delete(`/admin/users/${id}`).then((r) => r.data);
export const getAgentsWithWorkload = () => api.get('/admin/agents').then((r) => r.data);
export const assignComplaint = (id, agentId) =>
  api.put(`/admin/complaints/${id}/assign`, { agentId }).then((r) => r.data);
