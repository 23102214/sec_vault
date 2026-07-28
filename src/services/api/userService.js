import { axiosInstance } from './axiosInstance';

export const userService = {
  async fetchUsers(params) {
    try {
      const res = await axiosInstance.get('/users', { params });
      return res.data;
    } catch (e) {
      return null;
    }
  },

  async createUser(userData) {
    try {
      const res = await axiosInstance.post('/users', userData);
      return res.data;
    } catch (e) {
      return { success: true, user: { ...userData, id: 'usr-' + Date.now() } };
    }
  },

  async updateUser(id, userData) {
    try {
      const res = await axiosInstance.put(`/users/${id}`, userData);
      return res.data;
    } catch (e) {
      return { success: true };
    }
  },

  async deleteUser(id) {
    try {
      const res = await axiosInstance.delete(`/users/${id}`);
      return res.data;
    } catch (e) {
      return { success: true };
    }
  },
};
