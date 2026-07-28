import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'dark', // 'dark' | 'light'
  language: 'en-US',
  security: {
    mfaRequired: true,
    autoLockMinutes: 15,
    ipWhitelistEnabled: true,
    whitelistedIPs: ['192.168.1.0/24', '10.0.0.0/8'],
    sessionTimeoutMinutes: 60,
  },
  notificationsConfig: {
    emailAlerts: true,
    slackWebhooks: false,
    securityIncidentSMS: true,
    weeklyReportSummary: true,
  },
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    updateSecuritySettings: (state, action) => {
      state.security = { ...state.security, ...action.payload };
    },
    updateNotificationConfig: (state, action) => {
      state.notificationsConfig = { ...state.notificationsConfig, ...action.payload };
    },
  },
});

export const { setTheme, updateSecuritySettings, updateNotificationConfig } = settingsSlice.actions;

export default settingsSlice.reducer;
