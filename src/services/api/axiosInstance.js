import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-Client-Version': '2.4.0-enterprise',
  },
  timeout: 30000,
});

// Request Interceptor: Attach JWT Token from local storage / session
axiosInstance.interceptors.request.use(
  (config) => {
    const persistData = localStorage.getItem('persist:securevault-root');
    if (persistData) {
      try {
        const parsed = JSON.parse(persistData);
        if (parsed.auth) {
          const authObj = JSON.parse(parsed.auth);
          if (authObj.token) {
            config.headers.Authorization = `Bearer ${authObj.token}`;
          }
        }
      } catch (e) {
        // Ignored if non-json
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Global Error & Refresh Token Handling
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response) {
      const status = error.response.status;

      // Handle 401 Unauthorized - Refresh token mechanism
      if (status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
          // Trigger refresh token call or auto logout event
          window.dispatchEvent(new CustomEvent('auth:session_expired'));
        } catch (refreshErr) {
          window.dispatchEvent(new CustomEvent('auth:unauthorized'));
        }
      } else if (status === 403) {
        toast.error('Forbidden: You do not have permission to perform this action.');
      } else if (status >= 500) {
        toast.error('Enterprise Server Error. System engineers have been alerted.');
      }
    } else if (error.request) {
      // Network disconnected or offline mock fallback mode
      // Services handle local state fallback gracefully
    }

    return Promise.reject(error);
  }
);
