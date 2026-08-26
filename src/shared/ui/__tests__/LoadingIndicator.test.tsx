import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { LoadingIndicator } from '../LoadingIndicator';

jest.mock('@/shared/hooks/useTheme', () => ({
  useTheme: () => ({
    dark: false,
    colors: {
      primary: '#3B82F6',
      secondary: '#64748B',
      background: '#F8FAFC',
      surface: '#FFFFFF',
      textPrimary: '#0F172A',
      textSecondary: '#64748B',
      textInverse: '#FFFFFF',
      border: '#E2E8F0',
      error: '#DC3545',
      warning: '#F59E0B',
      success: '#22C55E',
      info: '#3B82F6',
      disabled: '#CBD5E1',
      placeholder: '#94A3B8',
      backdrop: 'rgba(15, 23, 42, 0.5)',
      card: '#FFFFFF',
      notification: '#DC3545',
    },
    typography: {
      fontFamily: 'Inter',
      fontFamilyMono: 'JetBrains Mono',
      sizes: { xs: 12, sm: 14, base: 16, lg: 18, xl: 20, xxl: 24, xxxl: 30 },
      weights: { regular: '400', medium: '500', semibold: '600', bold: '700' },
      lineHeights: { tight: 1.25, normal: 1.5, relaxed: 1.75 },
    },
    spacing: [0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64],
    borderRadius: { sm: 4, md: 8, lg: 12, xl: 16, full: 9999 },
    shadows: {
      sm: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
      md: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
      lg: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 5 },
    },
  }),
}));

describe('LoadingIndicator', () => {
  it('renders without a message', () => {
    render(<LoadingIndicator testID="loader" />);
    expect(screen.getByTestId('loader')).toBeTruthy();
  });

  it('has progressbar accessibility role', () => {
    render(<LoadingIndicator testID="loader" />);
    const container = screen.getByTestId('loader');
    expect(container.props.accessibilityRole).toBe('progressbar');
  });

  it('uses "Loading" as default accessibility label when no message', () => {
    render(<LoadingIndicator />);
    expect(screen.getByLabelText('Loading')).toBeTruthy();
  });

  it('renders with a message', () => {
    render(<LoadingIndicator message="Fetching data..." />);
    expect(screen.getByText('Fetching data...')).toBeTruthy();
  });

  it('uses the message as accessibility label', () => {
    render(<LoadingIndicator message="Processing migration..." />);
    expect(screen.getByLabelText('Processing migration...')).toBeTruthy();
  });

  it('does not render message text when message is empty string', () => {
    render(<LoadingIndicator message="" />);
    expect(screen.queryByText('')).toBeNull();
  });

  it('does not render message text when message is undefined', () => {
    render(<LoadingIndicator />);
    // Only the activity indicator should be present, no text
    expect(screen.queryByText('Fetching data...')).toBeNull();
  });

  it('renders with testID', () => {
    render(<LoadingIndicator testID="custom-loader" />);
    expect(screen.getByTestId('custom-loader')).toBeTruthy();
  });

  it('renders the activity indicator with accessibility label', () => {
    render(<LoadingIndicator />);
    expect(screen.getByLabelText('Loading indicator')).toBeTruthy();
  });
});
