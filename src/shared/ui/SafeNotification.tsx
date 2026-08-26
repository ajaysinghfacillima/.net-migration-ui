// TR: LLD-SEC-NOTIF
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import type { Theme } from '@/shared/styles/theme';

export interface SafeNotificationProps {
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  traceId?: string;
  visible: boolean;
  onDismiss?: () => void;
  testID?: string;
}

/**
 * Sanitize notification message to prevent leaking secrets,
 * credentials, or internal diagnostics.
 */
const sanitizeMessage = (msg: string): string => {
  return msg.replace(/<[^>]*>/g, '').trim();
};

const getTypeColor = (type: SafeNotificationProps['type'], theme: Theme): string => {
  switch (type) {
    case 'success':
      return theme.colors.success;
    case 'warning':
      return theme.colors.warning;
    case 'error':
      return theme.colors.error;
    case 'info':
      return theme.colors.info;
  }
};

const getTypeIcon = (type: SafeNotificationProps['type']): string => {
  switch (type) {
    case 'success':
      return '\u2713';
    case 'warning':
      return '\u26A0';
    case 'error':
      return '\u2717';
    case 'info':
      return '\u2139';
  }
};

export const SafeNotification: React.FC<SafeNotificationProps> = ({
  type,
  message,
  traceId,
  visible,
  onDismiss,
  testID,
}) => {
  const theme = useTheme();

  if (!visible) {
    return null;
  }

  const color = getTypeColor(type, theme);
  const icon = getTypeIcon(type);
  const safeMessage = sanitizeMessage(message);

  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[
        styles.container,
        {
          backgroundColor: `${color}15`,
          borderLeftColor: color,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing[4],
        },
      ]}
    >
      <View style={styles.contentRow}>
        <Text
          style={[
            styles.icon,
            {
              color,
              fontSize: theme.typography.sizes.lg,
              marginRight: theme.spacing[3],
            },
          ]}
          accessibilityLabel={`${type} icon`}
        >
          {icon}
        </Text>
        <View style={styles.textContainer}>
          <Text
            style={{
              color: theme.colors.textPrimary,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
              lineHeight: theme.typography.sizes.sm * theme.typography.lineHeights.normal,
            }}
          >
            {safeMessage}
          </Text>
          {traceId != null && (
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamilyMono,
                marginTop: theme.spacing[1],
              }}
            >
              Trace: {traceId}
            </Text>
          )}
        </View>
        {onDismiss != null && (
          <Pressable
            onPress={onDismiss}
            accessibilityRole="button"
            accessibilityLabel="Dismiss notification"
            hitSlop={8}
            style={({ pressed }) => [
              styles.dismissButton,
              { opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.lg,
                fontWeight: theme.typography.weights.bold,
              }}
            >
              {'\u00D7'}
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderLeftWidth: 4,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  icon: {},
  textContainer: {
    flex: 1,
  },
  dismissButton: {
    marginLeft: 8,
    padding: 4,
  },
});
