import { createSlice } from '@reduxjs/toolkit';
import { DEFAULT_ROLE_PERMISSIONS, ROLES } from '../../constants/roles';

const initialState = {
  roles: [
    {
      id: ROLES.ADMIN,
      name: 'System Administrator',
      description: 'Full system authorization including KMS keys, user management, and security audits.',
      permissions: [...DEFAULT_ROLE_PERMISSIONS[ROLES.ADMIN]],
      userCount: 3,
      isSystem: true,
    },
    {
      id: ROLES.MANAGER,
      name: 'Security Manager',
      description: 'Approves document access requests, manages department vaults, and monitors threat analytics.',
      permissions: [...DEFAULT_ROLE_PERMISSIONS[ROLES.MANAGER]],
      userCount: 8,
      isSystem: true,
    },
    {
      id: ROLES.EMPLOYEE,
      name: 'Standard Employee',
      description: 'Access to assigned internal documents, secure file uploader, and profile settings.',
      permissions: [...DEFAULT_ROLE_PERMISSIONS[ROLES.EMPLOYEE]],
      userCount: 142,
      isSystem: true,
    },
  ],
};

const roleSlice = createSlice({
  name: 'roles',
  initialState,
  reducers: {
    updateRolePermissions: (state, action) => {
      const { roleId, permissions } = action.payload;
      const role = state.roles.find((r) => r.id === roleId);
      if (role) {
        role.permissions = permissions;
      }
    },
  },
});

export const { updateRolePermissions } = roleSlice.actions;

export default roleSlice.reducer;
