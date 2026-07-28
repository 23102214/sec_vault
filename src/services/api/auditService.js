import { axiosInstance } from './axiosInstance';

export const auditService = {
  async fetchAuditLogs(params) {
    try {
      const res = await axiosInstance.get('/audit-logs', { params });
      return res.data;
    } catch (e) {
      return null;
    }
  },

  async exportAuditLogsCSV() {
    try {
      const res = await axiosInstance.get('/audit-logs/export', { responseType: 'blob' });
      return res.data;
    } catch (e) {
      return null;
    }
  },
};
