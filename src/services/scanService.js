import api from './api';

export const scanService = {
  async createScan(payload, signal) {
    const response = await api.post('/scans', payload, { signal });
    return response.data?.data;
  },

  async getScans(params) {
    const response = await api.get('/scans', { params });
    return response.data;
  },

  async getScanById(id) {
    const response = await api.get(`/scans/${id}`);
    return response.data?.data;
  },

  async deleteScan(id) {
    const response = await api.delete(`/scans/${id}`);
    return response.data;
  },

  async downloadReport(id) {
    return api.get(`/scans/${id}/report`, { responseType: 'blob' });
  },

  async checkBackendHealth() {
    try {
      const response = await api.get('/health', { timeout: 3000 });
      return response.data;
    } catch {
      return null;
    }
  },
};
