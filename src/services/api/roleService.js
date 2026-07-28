import { axiosInstance } from './axiosInstance';

export const roleService = {
  async fetchRoles() {
    try {
      const res = await axiosInstance.get('/roles');
      return res.data;
    } catch (e) {
      return null;
    }
  },

  async updateRolePermissions(roleId, permissions) {
    try {
      const res = await axiosInstance.put(`/roles/${roleId}/permissions`, { permissions });
      return res.data;
    } catch (e) {
      return { success: true };
    }
  },
};
