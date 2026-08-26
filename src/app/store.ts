// Redux store setup for the Autonomous .NET 10 Migration Tool

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Feature slice imports
// These slices will be created in their respective feature directories.
// Import stubs are used here; each slice must export a default reducer.
import migrationReducer from '../features/migration/store/migrationSlice';
import executionStatusReducer from '../features/migration/store/executionStatusSlice';
import cancellationReducer from '../features/migration/store/cancellationSlice';
import artifactsReducer from '../features/migration/store/artifactSlice';
import evidenceReducer from '../features/migration/store/evidenceSlice';
import submissionOptionsReducer from '../features/migration/store/submissionOptionsSlice';
import authReducer from './authSlice';
import preferencesReducer from './preferencesSlice';

import { setStoreRef } from '../shared/api/apiCaller';

const rootReducer = combineReducers({
  migration: migrationReducer,
  executionStatus: executionStatusReducer,
  cancellation: cancellationReducer,
  artifacts: artifactsReducer,
  evidence: evidenceReducer,
  submissionOptions: submissionOptionsReducer,
  auth: authReducer,
  preferences: preferencesReducer,
});

// redux-persist configuration
// Persist non-sensitive preferences only. Access tokens and identity claims are
// deliberately session-memory state and must never be written to AsyncStorage.
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['preferences'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore redux-persist action types for serializable check
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// Inject the store reference into the API caller for auth token access
setStoreRef(store);

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
