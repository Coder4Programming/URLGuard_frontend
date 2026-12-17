import api from './api';

export const threatService = {
  getThreats: (params) => api.get('/threats', { params }),
  getThreatById: (id) => api.get(`/threats/${id}`),
};
