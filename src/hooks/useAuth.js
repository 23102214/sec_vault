import { useSelector, useDispatch } from 'react-redux';
import { loginUser, logout, setRole, setSessionExpired } from '../redux/slices/authSlice';
import { hasPermission, hasAnyRole } from '../utils/permissions';

export function useAuth() {
  const dispatch = useDispatch();
  const authState = useSelector((state) => state.auth);

  const checkPermission = (permission) => {
    return hasPermission(authState.role, permission);
  };

  const checkRoles = (roles) => {
    return hasAnyRole(authState.role, roles);
  };

  const switchRole = (newRole) => {
    dispatch(setRole(newRole));
  };

  return {
    user: authState.user,
    token: authState.token,
    role: authState.role,
    isAuthenticated: authState.isAuthenticated,
    loading: authState.loading,
    error: authState.error,
    sessionExpired: authState.sessionExpired,
    login: (credentials) => dispatch(loginUser(credentials)).unwrap(),
    logout: () => dispatch(logout()),
    switchRole,
    checkPermission,
    checkRoles,
    setSessionExpired: (val) => dispatch(setSessionExpired(val)),
  };
}
