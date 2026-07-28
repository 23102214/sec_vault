import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  logs: [], // Populated as actions occur or dynamically logged
  filters: {
    search: '',
    action: 'ALL',
    user: 'ALL',
    dateRange: '7d',
  },
};

const auditSlice = createSlice({
  name: 'audit',
  initialState,
  reducers: {
    addAuditLog: (state, action) => {
      state.logs.unshift({
        id: 'aud-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
        timestamp: new Date().toISOString(),
        user: action.payload.user || 'System',
        role: action.payload.role || 'ADMIN',
        action: action.payload.action,
        ipAddress: action.payload.ipAddress || '192.168.1.104',
        device: action.payload.device || 'MacBook Pro (macOS 15.1)',
        browser: action.payload.browser || 'Chrome 128.0',
        location: action.payload.location || 'San Francisco, CA, US',
        status: action.payload.status || 'SUCCESS',
        details: action.payload.details || '',
      });
    },
    setAuditFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
});

export const { addAuditLog, setAuditFilters } = auditSlice.actions;

export default auditSlice.reducer;
