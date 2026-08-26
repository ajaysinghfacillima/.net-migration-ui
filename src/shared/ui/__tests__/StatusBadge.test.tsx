import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { StatusBadge } from '../StatusBadge';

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

describe('StatusBadge', () => {
  it('renders the status text', () => {
    render(<StatusBadge status="Completed" />);
    expect(screen.getByText('Completed')).toBeTruthy();
  });

  it('has correct accessibility label', () => {
    render(<StatusBadge status="Failed" />);
    expect(screen.getByLabelText('Status: Failed')).toBeTruthy();
  });

  it('renders with success variant', () => {
    render(<StatusBadge status="Completed" variant="success" testID="badge" />);
    const badge = screen.getByTestId('badge');
    expect(badge).toBeTruthy();
    expect(screen.getByText('Completed')).toBeTruthy();
  });

  it('renders with error variant', () => {
    render(<StatusBadge status="Failed" variant="error" testID="badge" />);
    expect(screen.getByTestId('badge')).toBeTruthy();
    expect(screen.getByText('Failed')).toBeTruthy();
  });

  it('renders with warning variant', () => {
    render(<StatusBadge status="Warning" variant="warning" />);
    expect(screen.getByText('Warning')).toBeTruthy();
  });

  it('renders with info variant', () => {
    render(<StatusBadge status="In Progress" variant="info" />);
    expect(screen.getByText('In Progress')).toBeTruthy();
  });

  it('renders with neutral variant by default', () => {
    render(<StatusBadge status="Pending" testID="badge" />);
    expect(screen.getByTestId('badge')).toBeTruthy();
    expect(screen.getByText('Pending')).toBeTruthy();
  });

  it('renders with sm size', () => {
    render(<StatusBadge status="Active" size="sm" testID="badge" />);
    expect(screen.getByTestId('badge')).toBeTruthy();
  });

  it('renders with md size', () => {
    render(<StatusBadge status="Active" size="md" testID="badge" />);
    expect(screen.getByTestId('badge')).toBeTruthy();
  });
});
