import api from './api';

export const getMessages = (complaintId) => api.get(`/messages/${complaintId}`).then((r) => r.data);
export const sendMessageRest = (complaintId, text) =>
  api.post(`/messages/${complaintId}`, { text }).then((r) => r.data);
