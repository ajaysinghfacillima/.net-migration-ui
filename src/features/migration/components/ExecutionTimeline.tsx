// TR: LLD-0006
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import type { Theme } from '@/shared/styles/theme';

export interface ExecutionPhase {
  name: string;
  status: 'completed' | 'inProgress' | 'warning' | 'failed' | 'pending';
}

export interface ExecutionTimelineProps {
  phases: ExecutionPhase[];
  testID?: string;
}

const getStatusColor = (
  status: ExecutionPhase['status'],
  theme: Theme,
): string => {
  switch (status) {
    case 'completed':
      return theme.colors.success;
    case 'inProgress':
      return theme.colors.primary;
    case 'warning':
      return theme.colors.warning;
    case 'failed':
      return theme.colors.error;
    case 'pending':
      return theme.colors.disabled;
  }
};

const getStatusIcon = (status: ExecutionPhase['status']): string => {
  switch (status) {
    case 'completed':
      return '\u2713';
    case 'inProgress':
      return '\u25B6';
    case 'warning':
      return '\u26A0';
    case 'failed':
      return '\u2717';
    case 'pending':
      return '\u25CB';
  }
};

export const ExecutionTimeline: React.FC<ExecutionTimelineProps> = ({
  phases,
  testID,
}) => {
  const theme = useTheme();

  return (
    <ScrollView
      testID={testID}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[
        styles.scrollContent,
        { paddingVertical: theme.spacing[3] },
      ]}
      accessibilityRole="list"
      accessibilityLabel="Execution timeline"
    >
      {phases.map((phase, index) => {
        const color = getStatusColor(phase.status, theme);
        const icon = getStatusIcon(phase.status);
        const isLast = index === phases.length - 1;

        return (
          <View
            key={`${phase.name}-${index}`}
            style={styles.phaseItem}
            accessibilityRole="none"
            accessibilityLabel={`${phase.name}: ${phase.status}`}
          >
            <View style={styles.iconRow}>
              <View
                style={[
                  styles.iconCircle,
                  {
                    backgroundColor: `${color}20`,
                    borderColor: color,
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                  },
                ]}
              >
                <Text
                  style={{
                    color,
                    fontSize: theme.typography.sizes.sm,
                    fontWeight: theme.typography.weights.bold,
                  }}
                >
                  {icon}
                </Text>
              </View>
              {!isLast && (
                <View
                  style={[
                    styles.connector,
                    {
                      backgroundColor: theme.colors.border,
                      height: 2,
                      width: 24,
                    },
                  ]}
                />
              )}
            </View>
            <Text
              style={{
                color: theme.colors.textPrimary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                fontWeight: theme.typography.weights.medium,
                marginTop: theme.spacing[2],
                textAlign: 'center',
                maxWidth: 80,
              }}
              numberOfLines={2}
            >
              {phase.name}
            </Text>
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  phaseItem: {
    alignItems: 'center',
    marginHorizontal: 4,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  connector: {},
});
