import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';

export interface LoadingIndicatorProps {
  message?: string;
  size?: 'small' | 'large';
  testID?: string;
}

export const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({
  message,
  size = 'small',
  testID,
}) => {
  const theme = useTheme();

  return (
    <View
      testID={testID}
      accessibilityRole="progressbar"
      accessibilityLabel={message ?? 'Loading'}
      accessibilityLiveRegion="polite"
      style={[styles.container, { padding: theme.spacing[5] }]}
    >
      <ActivityIndicator
        size={size}
        color={theme.colors.primary}
        accessibilityLabel="Loading indicator"
      />
      {message != null && message.length > 0 && (
        <Text
          style={[
            styles.message,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
              marginTop: theme.spacing[3],
            },
          ]}
        >
          {message}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
  },
});
