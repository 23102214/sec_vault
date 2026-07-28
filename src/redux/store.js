import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import authReducer from './slices/authSlice';
import documentReducer from './slices/documentSlice';
import userReducer from './slices/userSlice';
import roleReducer from './slices/roleSlice';
import auditReducer from './slices/auditSlice';
import analyticsReducer from './slices/analyticsSlice';
import notificationReducer from './slices/notificationSlice';
import settingsReducer from './slices/settingsSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  documents: documentReducer,
  users: userReducer,
  roles: roleReducer,
  audit: auditReducer,
  analytics: analyticsReducer,
  notification: notificationReducer,
  settings: settingsReducer,
});

const persistConfig = {
  key: 'securevault-root',
  version: 1,
  storage,
  whitelist: ['auth', 'documents', 'users', 'roles', 'settings', 'notification', 'audit'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
