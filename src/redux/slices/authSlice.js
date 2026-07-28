import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authService } from '../../services/api/authService';

export const loginUser = createAsyncThunk('auth/loginUser', async (credentials, { rejectWithValue }) => {
  try {
    const data = await authService.login(credentials);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Invalid credentials');
  }
});

const initialState = {
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,
  role: null,
  mfaVerified: false,
  loading: false,
  error: null,
  sessionExpired: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setRole: (state, action) => {
      state.role = action.payload;
      if (state.user) {
        state.user.role = action.payload;
        if (action.payload === 'ADMIN') {
          state.user.name = 'Alex Vance (Admin)';
        } else if (action.payload === 'MANAGER') {
          state.user.name = 'Sarah Jenkins (Manager)';
        } else {
          state.user.name = 'David Chen (Employee)';
        }
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.role = null;
      state.mfaVerified = false;
      state.sessionExpired = false;
    },
    setSessionExpired: (state, action) => {
      state.sessionExpired = action.payload;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    setMFAVerified: (state, action) => {
      state.mfaVerified = action.payload;
    },
    updateProfileInfo: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.refreshToken = action.payload.refreshToken;
        state.role = action.payload.user?.role || 'EMPLOYEE';
        state.mfaVerified = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setRole, logout, setSessionExpired, clearAuthError, setMFAVerified, updateProfileInfo } =
  authSlice.actions;

export default authSlice.reducer;
