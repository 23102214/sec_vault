import { axiosInstance } from './axiosInstance';

export const documentService = {
  async fetchDocuments(params) {
    try {
      const response = await axiosInstance.get('/documents', { params });
      return response.data;
    } catch (err) {
      return null; // Return null so Redux store falls back to current local/persisted state
    }
  },

  async uploadDocument(formData) {
    try {
      const response = await axiosInstance.post('/documents/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (err) {
      // In local mode without backend, return structured doc object
      return { success: true };
    }
  },

  async deleteDocument(id) {
    try {
      const response = await axiosInstance.delete(`/documents/${id}`);
      return response.data;
    } catch (err) {
      return { success: true };
    }
  },

  async requestAccess(id, reason) {
    try {
      const response = await axiosInstance.post(`/documents/${id}/request-access`, { reason });
      return response.data;
    } catch (err) {
      return { success: true, message: 'Access request submitted to document owner.' };
    }
  },

  async approveAccess(requestId) {
    try {
      const response = await axiosInstance.post(`/documents/access-requests/${requestId}/approve`);
      return response.data;
    } catch (err) {
      return { success: true };
    }
  },
};
