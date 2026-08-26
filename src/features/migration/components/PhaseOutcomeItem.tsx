import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { StatusBadge } from '@/shared/ui/StatusBadge';

export interface PhaseOutcomeItemProps {
  phase: string;
  status: string;
  attempt: number;
  startedAt?: string | null;
  completedAt?: string | null;
  summary?: string | null;
  findingCount: number;
  expanded?: boolean;
  onToggle?: () => void;
  testID?: string;
}

const statusToVariant = (
  status: string,
): 'success' | 'warning' | 'error' | 'info' | 'neutral' => {
  switch (status.toLowerCase()) {
    case 'completed':
    case 'success':
      return 'success';
    case 'warning':
      return 'warning';
    case 'failed':
    case 'error':
      return 'error';
    case 'inprogress':
    case 'in_progress':
    case 'running':
      return 'info';
    default:
      return 'neutral';
  }
};

export const PhaseOutcomeItem: React.FC<PhaseOutcomeItemProps> = ({
  phase,
  status,
  attempt,
  startedAt,
  completedAt,
  summary,
  findingCount,
  expanded = false,
  onToggle,
  testID,
}) => {
  const theme = useTheme();

  return (
    <View
      testID={testID}
      accessibilityRole="none"
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.md,
          borderWidth: 1,
          borderColor: theme.colors.border,
          marginBottom: theme.spacing[3],
        },
      ]}
    >
      <Pressable
        onPress={onToggle}
        disabled={onToggle == null}
        accessibilityRole="button"
        accessibilityLabel={`${phase} phase, ${status}, ${expanded ? 'collapse' : 'expand'}`}
        accessibilityState={{ expanded }}
        style={({ pressed }) => [
          styles.header,
          {
            padding: theme.spacing[4],
            backgroundColor: pressed ? `${theme.colors.primary}05` : 'transparent',
          },
        ]}
      >
        <View style={styles.headerLeft}>
          {onToggle != null && (
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.sm,
                marginRight: theme.spacing[3],
              }}
            >
              {expanded ? '\u25BC' : '\u25B6'}
            </Text>
          )}
          <View style={{ flex: 1 }}>
            <Text
              style={{
                color: theme.colors.textPrimary,
                fontSize: theme.typography.sizes.base,
                fontWeight: theme.typography.weights.semibold,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              {phase}
            </Text>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing[1],
              }}
            >
              Attempt {attempt} {findingCount > 0 ? `\u2022 ${findingCount} finding${findingCount !== 1 ? 's' : ''}` : ''}
            </Text>
          </View>
        </View>
        <StatusBadge
          status={status}
          variant={statusToVariant(status)}
          size="sm"
        />
      </Pressable>

      {expanded && (
        <View
          style={[
            styles.expandedContent,
            {
              paddingHorizontal: theme.spacing[4],
              paddingBottom: theme.spacing[4],
              borderTopWidth: 1,
              borderTopColor: theme.colors.border,
              paddingTop: theme.spacing[3],
            },
          ]}
        >
          {startedAt != null && (
            <View style={styles.metaRow}>
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                }}
              >
                Started: {startedAt}
              </Text>
            </View>
          )}
          {completedAt != null && (
            <View style={[styles.metaRow, { marginTop: theme.spacing[1] }]}>
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                }}
              >
                Completed: {completedAt}
              </Text>
            </View>
          )}
          {summary != null && (
            <Text
              style={{
                color: theme.colors.textPrimary,
                fontSize: theme.typography.sizes.sm,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing[3],
                lineHeight: theme.typography.sizes.sm * theme.typography.lineHeights.normal,
              }}
            >
              {summary}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  expandedContent: {},
  metaRow: {},
});
