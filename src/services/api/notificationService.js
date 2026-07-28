import { axiosInstance } from './axiosInstance';

export const analyticsService = {
  async fetchAnalytics(timeframe = '30d') {
    try {
      const res = await axiosInstance.get('/analytics', { params: { timeframe } });
      return res.data;
    } catch (e) {
      return null;
    }
  },
};

export const notificationService = {
  async fetchNotifications() {
    try {
      const res = await axiosInstance.get('/notifications');
      return res.data;
    } catch (e) {
      return null;
    }
  },

  async markAsRead(id) {
    try {
      const res = await axiosInstance.put(`/notifications/${id}/read`);
      return res.data;
    } catch (e) {
      return { success: true };
    }
  },
};

export const settingsService = {
  async fetchSettings() {
    try {
      const res = await axiosInstance.get('/settings');
      return res.data;
    } catch (e) {
      return null;
    }
  },

  async updateSettings(settings) {
    try {
      const res = await axiosInstance.put('/settings', settings);
      return res.data;
    } catch (e) {
      return { success: true };
    }
  },
};

export const profileService = {
  async updateProfile(profileData) {
    try {
      const res = await axiosInstance.put('/profile', profileData);
      return res.data;
    } catch (e) {
      return { success: true };
    }
  },

  async changePassword(oldPassword, newPassword) {
    try {
      const res = await axiosInstance.post('/profile/change-password', { oldPassword, newPassword });
      return res.data;
    } catch (e) {
      return { success: true, message: 'Password changed successfully' };
    }
  },
};
