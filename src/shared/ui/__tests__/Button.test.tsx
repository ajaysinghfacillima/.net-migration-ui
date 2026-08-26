import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { Button } from '../Button';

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

describe('Button', () => {
  it('renders the title text', () => {
    render(<Button title="Submit" onPress={jest.fn()} />);
    expect(screen.getByText('Submit')).toBeTruthy();
  });

  it('has correct accessibility role', () => {
    render(<Button title="Submit" onPress={jest.fn()} />);
    expect(screen.getByRole('button')).toBeTruthy();
  });

  it('uses title as accessibility label by default', () => {
    render(<Button title="Submit" onPress={jest.fn()} />);
    expect(screen.getByLabelText('Submit')).toBeTruthy();
  });

  it('uses custom accessibilityLabel when provided', () => {
    render(
      <Button
        title="Submit"
        onPress={jest.fn()}
        accessibilityLabel="Submit migration"
      />,
    );
    expect(screen.getByLabelText('Submit migration')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    render(<Button title="Submit" onPress={onPress} />);
    fireEvent.press(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const onPress = jest.fn();
    render(<Button title="Submit" onPress={onPress} disabled />);
    fireEvent.press(screen.getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('marks accessibility state as disabled when disabled', () => {
    render(<Button title="Submit" onPress={jest.fn()} disabled />);
    const button = screen.getByRole('button');
    expect(button.props.accessibilityState).toEqual(
      expect.objectContaining({ disabled: true }),
    );
  });

  it('does not call onPress when loading', () => {
    const onPress = jest.fn();
    render(<Button title="Submit" onPress={onPress} loading />);
    fireEvent.press(screen.getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('marks accessibility state as busy when loading', () => {
    render(<Button title="Submit" onPress={jest.fn()} loading />);
    const button = screen.getByRole('button');
    expect(button.props.accessibilityState).toEqual(
      expect.objectContaining({ busy: true }),
    );
  });

  it('renders with testID', () => {
    render(
      <Button title="Submit" onPress={jest.fn()} testID="submit-button" />,
    );
    expect(screen.getByTestId('submit-button')).toBeTruthy();
  });
});
