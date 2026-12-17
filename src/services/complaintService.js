import api from './api';

export const complaintService = {
  createComplaint: (payload) => api.post('/complaints', payload),
  getComplaints: (params) => api.get('/complaints', { params }),
  getComplaintById: (id) => api.get(`/complaints/${id}`),
  updateComplaint: (id, payload) => api.patch(`/complaints/${id}`, payload),
  deleteComplaint: (id) => api.delete(`/complaints/${id}`),
  generateNarrative: (id, payload) => api.post(`/complaints/${id}/generate`, payload),
  downloadPdf: (id) => api.get(`/complaints/${id}/pdf`, { responseType: 'blob' }),
  downloadDocx: (id) => api.get(`/complaints/${id}/docx`, { responseType: 'blob' }),
  uploadEvidence: (id, formData) =>
    api.post(`/complaints/${id}/evidence`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getEvidence: (id) => api.get(`/complaints/${id}/evidence`),
  deleteEvidence: (id, evidenceId) =>
    api.delete(`/complaints/${id}/evidence/${evidenceId}`),
};
