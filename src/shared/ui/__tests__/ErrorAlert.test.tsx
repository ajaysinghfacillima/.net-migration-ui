import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { ErrorAlert } from '../ErrorAlert';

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

describe('ErrorAlert', () => {
  it('renders the error message', () => {
    render(<ErrorAlert message="Something went wrong." />);
    expect(screen.getByText('Something went wrong.')).toBeTruthy();
  });

  it('renders the "Error" title', () => {
    render(<ErrorAlert message="Oops." />);
    expect(screen.getByText('Error')).toBeTruthy();
  });

  it('has alert accessibility role', () => {
    render(<ErrorAlert message="Fail" testID="error-alert" />);
    const alertView = screen.getByTestId('error-alert');
    expect(alertView.props.accessibilityRole).toBe('alert');
  });

  it('renders the error code when provided', () => {
    render(<ErrorAlert message="Fail" code="HTTP_500" />);
    expect(screen.getByText(/Code: HTTP_500/)).toBeTruthy();
  });

  it('does not render code text when code is not provided', () => {
    render(<ErrorAlert message="Fail" />);
    expect(screen.queryByText(/Code:/)).toBeNull();
  });

  it('renders the traceId when provided', () => {
    render(<ErrorAlert message="Fail" traceId="trace-abc-123" />);
    expect(screen.getByText(/Trace: trace-abc-123/)).toBeTruthy();
  });

  it('does not render trace text when traceId is not provided', () => {
    render(<ErrorAlert message="Fail" />);
    expect(screen.queryByText(/Trace:/)).toBeNull();
  });

  it('renders retry button when onRetry is provided', () => {
    const onRetry = jest.fn();
    render(<ErrorAlert message="Fail" onRetry={onRetry} />);
    expect(screen.getByLabelText('Retry')).toBeTruthy();
  });

  it('calls onRetry when retry button is pressed', () => {
    const onRetry = jest.fn();
    render(<ErrorAlert message="Fail" onRetry={onRetry} />);
    fireEvent.press(screen.getByLabelText('Retry'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('does not render retry button when onRetry is not provided', () => {
    render(<ErrorAlert message="Fail" />);
    expect(screen.queryByLabelText('Retry')).toBeNull();
  });

  it('renders all parts together', () => {
    const onRetry = jest.fn();
    render(
      <ErrorAlert
        message="Server error occurred."
        code="HTTP_500"
        traceId="trace-xyz"
        onRetry={onRetry}
        testID="full-error"
      />,
    );
    expect(screen.getByTestId('full-error')).toBeTruthy();
    expect(screen.getByText('Error')).toBeTruthy();
    expect(screen.getByText('Server error occurred.')).toBeTruthy();
    expect(screen.getByText(/Code: HTTP_500/)).toBeTruthy();
    expect(screen.getByText(/Trace: trace-xyz/)).toBeTruthy();
    expect(screen.getByLabelText('Retry')).toBeTruthy();
  });

  it('strips HTML tags from the message', () => {
    render(<ErrorAlert message="<b>Bold</b> error <script>alert(1)</script>" />);
    expect(screen.getByText('Bold error alert(1)')).toBeTruthy();
  });
});
