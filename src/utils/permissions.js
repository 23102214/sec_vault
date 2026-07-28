import { DEFAULT_ROLE_PERMISSIONS } from '../constants/roles';

export function hasPermission(userRole, permission) {
  if (!userRole) return false;
  const permissions = DEFAULT_ROLE_PERMISSIONS[userRole] || [];
  return permissions.includes(permission);
}

export function hasAnyRole(userRole, requiredRoles = []) {
  if (!userRole) return false;
  if (requiredRoles.length === 0) return true;
  return requiredRoles.includes(userRole);
}
