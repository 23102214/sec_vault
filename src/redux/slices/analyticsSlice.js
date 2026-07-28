import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  timeframe: '30d',
  metrics: {
    threatLevel: 'LOW',
    failedLoginsToday: 2,
    activeSessions: 14,
    anomaliesDetected: 0,
  },
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    setTimeframe: (state, action) => {
      state.timeframe = action.payload;
    },
  },
});

export const { setTimeframe } = analyticsSlice.actions;

export default analyticsSlice.reducer;
