import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { IntegrityHash } from '@/shared/ui/IntegrityHash';

export interface ArtifactListItemProps {
  artifactId: string;
  artifactType: string;
  name: string;
  integrityHash: string;
  retrievalReference?: string | null;
  contentType?: string;
  sizeBytes?: number;
  onRetrieve?: () => void;
  testID?: string;
}

const getTypeIcon = (artifactType: string): string => {
  switch (artifactType.toLowerCase()) {
    case 'report':
      return '\uD83D\uDCC4';
    case 'log':
      return '\uD83D\uDCDD';
    case 'package':
    case 'archive':
      return '\uD83D\uDCE6';
    case 'binary':
      return '\u2699';
    case 'config':
    case 'configuration':
      return '\u2699';
    default:
      return '\uD83D\uDCC1';
  }
};

const formatBytes = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const ArtifactListItem: React.FC<ArtifactListItemProps> = ({
  artifactId,
  artifactType,
  name,
  integrityHash,
  retrievalReference,
  contentType,
  sizeBytes,
  onRetrieve,
  testID,
}) => {
  const theme = useTheme();
  const typeIcon = getTypeIcon(artifactType);

  return (
    <View
      testID={testID}
      accessibilityRole="none"
      accessibilityLabel={`Artifact: ${name}, type: ${artifactType}`}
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
        <Text
          style={{
            fontSize: theme.typography.sizes.xl,
            marginRight: theme.spacing[3],
          }}
          accessibilityLabel={`${artifactType} icon`}
        >
          {typeIcon}
        </Text>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: theme.colors.textPrimary,
              fontSize: theme.typography.sizes.base,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
            }}
            numberOfLines={1}
          >
            {name}
          </Text>
          <View style={[styles.metaRow, { marginTop: theme.spacing[1] }]}>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              {artifactType}
            </Text>
            {contentType != null && (
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginLeft: theme.spacing[3],
                }}
              >
                {'\u2022'} {contentType}
              </Text>
            )}
            {sizeBytes != null && (
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginLeft: theme.spacing[3],
                }}
              >
                {'\u2022'} {formatBytes(sizeBytes)}
              </Text>
            )}
          </View>
        </View>
      </View>

      <View style={{ marginTop: theme.spacing[3] }}>
        <IntegrityHash hash={integrityHash} label="Integrity" truncated />
      </View>

      <Text
        style={{
          color: theme.colors.textSecondary,
          fontSize: theme.typography.sizes.xs,
          fontFamily: theme.typography.fontFamilyMono,
          marginTop: theme.spacing[2],
        }}
      >
        ID: {artifactId}
      </Text>

      {onRetrieve != null && (
        <Pressable
          onPress={onRetrieve}
          accessibilityRole="button"
          accessibilityLabel={`Retrieve artifact ${name}`}
          style={({ pressed }) => [
            styles.retrieveButton,
            {
              borderWidth: 1,
              borderColor: theme.colors.primary,
              borderRadius: theme.borderRadius.md,
              paddingVertical: theme.spacing[2],
              paddingHorizontal: theme.spacing[4],
              marginTop: theme.spacing[3],
              backgroundColor: pressed ? `${theme.colors.primary}10` : 'transparent',
            },
          ]}
        >
          <Text
            style={{
              color: theme.colors.primary,
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            Retrieve
          </Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  retrieveButton: {
    alignSelf: 'flex-start',
  },
});
