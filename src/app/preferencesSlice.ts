// User preferences state management

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark';

export interface PreferencesState {
  themeMode: ThemeMode;
}

const initialState: PreferencesState = {
  themeMode: 'light',
};

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
    },
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.themeMode = action.payload;
    },
  },
});

export const { toggleTheme, setThemeMode } = preferencesSlice.actions;

export default preferencesSlice.reducer;
