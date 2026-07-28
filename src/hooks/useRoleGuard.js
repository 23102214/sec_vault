import { useAuth } from './useAuth';

export function useRoleGuard(allowedRoles = [], requiredPermission = null) {
  const { role, checkPermission, checkRoles } = useAuth();

  const isRoleAllowed = allowedRoles.length === 0 || checkRoles(allowedRoles);
  const isPermissionAllowed = !requiredPermission || checkPermission(requiredPermission);

  return {
    isAuthorized: isRoleAllowed && isPermissionAllowed,
    userRole: role,
  };
}
