import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [],
  selectedUser: null,
  filters: {
    search: '',
    role: 'ALL',
    department: 'ALL',
    status: 'ALL',
  },
  loading: false,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.users.unshift(action.payload);
    },
    updateUser: (state, action) => {
      const idx = state.users.findIndex((u) => u.id === action.payload.id);
      if (idx !== -1) {
        state.users[idx] = { ...state.users[idx], ...action.payload };
      }
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter((u) => u.id !== action.payload);
    },
    toggleUserStatus: (state, action) => {
      const user = state.users.find((u) => u.id === action.payload);
      if (user) {
        user.status = user.status === 'ACTIVE' ? 'DEACTIVATED' : 'ACTIVE';
      }
    },
    setUserFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
});

export const { addUser, updateUser, deleteUser, toggleUserStatus, setUserFilters } = userSlice.actions;

export default userSlice.reducer;
