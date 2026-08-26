import reducer, {
  toggleTheme,
  setThemeMode,
  PreferencesState,
} from '../preferencesSlice';

describe('preferencesSlice', () => {
  it('has correct initial state with light theme', () => {
    const state = reducer(undefined, { type: '@@INIT' });
    expect(state).toEqual({
      themeMode: 'light',
    });
  });

  it('toggles from light to dark', () => {
    const prevState: PreferencesState = { themeMode: 'light' };
    const state = reducer(prevState, toggleTheme());
    expect(state.themeMode).toBe('dark');
  });

  it('toggles from dark to light', () => {
    const prevState: PreferencesState = { themeMode: 'dark' };
    const state = reducer(prevState, toggleTheme());
    expect(state.themeMode).toBe('light');
  });

  it('toggles twice returns to original', () => {
    let state = reducer(undefined, toggleTheme());
    expect(state.themeMode).toBe('dark');
    state = reducer(state, toggleTheme());
    expect(state.themeMode).toBe('light');
  });

  it('sets theme to dark via setThemeMode', () => {
    const state = reducer(undefined, setThemeMode('dark'));
    expect(state.themeMode).toBe('dark');
  });

  it('sets theme to light via setThemeMode', () => {
    const prevState: PreferencesState = { themeMode: 'dark' };
    const state = reducer(prevState, setThemeMode('light'));
    expect(state.themeMode).toBe('light');
  });

  it('setting the same theme mode is idempotent', () => {
    const prevState: PreferencesState = { themeMode: 'dark' };
    const state = reducer(prevState, setThemeMode('dark'));
    expect(state.themeMode).toBe('dark');
  });
});
