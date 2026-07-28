import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [
    {
      id: 'notif-1',
      title: 'KMS Key Rotation Completed',
      message: 'Automated 90-day hardware security module (HSM) key rotation executed successfully.',
      type: 'SECURITY_ALERT',
      timestamp: new Date().toISOString(),
      read: false,
    },
    {
      id: 'notif-2',
      title: 'New Access Approval Required',
      message: 'David Chen requested access to Q3 Financial Audit Reports.',
      type: 'APPROVAL_REQUEST',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      read: false,
    },
  ],
  filter: 'ALL',
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    addNotification: (state, action) => {
      state.notifications.unshift({
        id: 'notif-' + Date.now(),
        title: action.payload.title,
        message: action.payload.message,
        type: action.payload.type || 'INFO',
        timestamp: new Date().toISOString(),
        read: false,
      });
    },
    markAsRead: (state, action) => {
      const notif = state.notifications.find((n) => n.id === action.payload);
      if (notif) notif.read = true;
    },
    markAllAsRead: (state) => {
      state.notifications.forEach((n) => (n.read = true));
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },
  },
});

export const { addNotification, markAsRead, markAllAsRead, clearNotifications } = notificationSlice.actions;

export default notificationSlice.reducer;
