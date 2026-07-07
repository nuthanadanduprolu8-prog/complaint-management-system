import api from './api';

export const getSummary = () => api.get('/analytics/summary').then((r) => r.data);
export const getCategoryDistribution = () =>
  api.get('/analytics/category-distribution').then((r) => r.data);
export const getMonthlyTrends = () => api.get('/analytics/monthly-trends').then((r) => r.data);
export const getAgentPerformance = () => api.get('/analytics/agent-performance').then((r) => r.data);
