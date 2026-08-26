// TR: LLD-SEC-MSG
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';

export interface ErrorAlertProps {
  message: string;
  code?: string;
  traceId?: string;
  onRetry?: () => void;
  testID?: string;
}

/**
 * Sanitize a message string to prevent display of sensitive data.
 * Strips potential HTML tags and trims whitespace.
 */
const sanitizeMessage = (msg: string): string => {
  return msg.replace(/<[^>]*>/g, '').trim();
};

export const ErrorAlert: React.FC<ErrorAlertProps> = ({
  message,
  code,
  traceId,
  onRetry,
  testID,
}) => {
  const theme = useTheme();
  const safeMessage = sanitizeMessage(message);

  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      style={[
        styles.container,
        {
          backgroundColor: `${theme.colors.error}10`,
          borderLeftColor: theme.colors.error,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing[5],
        },
      ]}
    >
      <View style={styles.headerRow}>
        <Text
          style={[
            styles.icon,
            {
              color: theme.colors.error,
              fontSize: theme.typography.sizes.lg,
            },
          ]}
          accessibilityLabel="Error icon"
        >
          {'\u26A0'}
        </Text>
        <Text
          style={[
            styles.title,
            {
              color: theme.colors.error,
              fontSize: theme.typography.sizes.base,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
              marginLeft: theme.spacing[3],
            },
          ]}
        >
          Error
        </Text>
      </View>

      <Text
        style={[
          styles.message,
          {
            color: theme.colors.textPrimary,
            fontSize: theme.typography.sizes.sm,
            fontFamily: theme.typography.fontFamily,
            marginTop: theme.spacing[3],
            lineHeight: theme.typography.sizes.sm * theme.typography.lineHeights.normal,
          },
        ]}
      >
        {safeMessage}
      </Text>

      {code != null && (
        <Text
          style={[
            styles.meta,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamilyMono,
              marginTop: theme.spacing[2],
            },
          ]}
        >
          Code: {code}
        </Text>
      )}

      {traceId != null && (
        <Text
          style={[
            styles.meta,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamilyMono,
              marginTop: theme.spacing[1],
            },
          ]}
        >
          Trace: {traceId}
        </Text>
      )}

      {onRetry != null && (
        <Pressable
          onPress={onRetry}
          accessibilityRole="button"
          accessibilityLabel="Retry"
          style={({ pressed }) => [
            styles.retryButton,
            {
              backgroundColor: pressed
                ? `${theme.colors.error}30`
                : `${theme.colors.error}15`,
              borderRadius: theme.borderRadius.sm,
              marginTop: theme.spacing[4],
              paddingVertical: theme.spacing[2],
              paddingHorizontal: theme.spacing[4],
            },
          ]}
        >
          <Text
            style={{
              color: theme.colors.error,
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            Retry
          </Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderLeftWidth: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {},
  title: {},
  message: {},
  meta: {},
  retryButton: {
    alignSelf: 'flex-start',
  },
});
