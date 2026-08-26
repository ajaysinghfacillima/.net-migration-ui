import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { StatusBadge } from '@/shared/ui/StatusBadge';

export interface FindingItemProps {
  findingId: string;
  category: string;
  severity: string;
  status: string;
  message: string;
  phase?: string | null;
  testID?: string;
}

const severityToVariant = (
  severity: string,
): 'success' | 'warning' | 'error' | 'info' | 'neutral' => {
  switch (severity.toLowerCase()) {
    case 'critical':
    case 'high':
      return 'error';
    case 'medium':
      return 'warning';
    case 'low':
      return 'info';
    default:
      return 'neutral';
  }
};

/**
 * Sanitize finding message to prevent display of unsafe content.
 */
const sanitizeMessage = (msg: string): string => {
  return msg.replace(/<[^>]*>/g, '').trim();
};

export const FindingItem: React.FC<FindingItemProps> = ({
  findingId,
  category,
  severity,
  status,
  message,
  phase,
  testID,
}) => {
  const theme = useTheme();
  const safeMessage = sanitizeMessage(message);

  return (
    <View
      testID={testID}
      accessibilityRole="none"
      accessibilityLabel={`Finding ${findingId}: ${severity} severity, ${category}`}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.md,
          borderWidth: 1,
          borderColor: theme.colors.border,
          padding: theme.spacing[4],
          marginBottom: theme.spacing[3],
        },
      ]}
    >
      <View style={styles.headerRow}>
        <StatusBadge
          status={severity}
          variant={severityToVariant(severity)}
          size="sm"
        />
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.xs,
            fontFamily: theme.typography.fontFamilyMono,
            marginLeft: theme.spacing[3],
          }}
        >
          {findingId}
        </Text>
      </View>

      <View style={[styles.metaRow, { marginTop: theme.spacing[3] }]}>
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.xs,
            fontFamily: theme.typography.fontFamily,
            fontWeight: theme.typography.weights.medium,
          }}
        >
          {category}
        </Text>
        {phase != null && (
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginLeft: theme.spacing[3],
            }}
          >
            {'\u2022'} {phase}
          </Text>
        )}
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.xs,
            fontFamily: theme.typography.fontFamily,
            marginLeft: theme.spacing[3],
          }}
        >
          {'\u2022'} {status}
        </Text>
      </View>

      <Text
        style={{
          color: theme.colors.textPrimary,
          fontSize: theme.typography.sizes.sm,
          fontFamily: theme.typography.fontFamily,
          marginTop: theme.spacing[3],
          lineHeight: theme.typography.sizes.sm * theme.typography.lineHeights.normal,
        }}
      >
        {safeMessage}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
});
