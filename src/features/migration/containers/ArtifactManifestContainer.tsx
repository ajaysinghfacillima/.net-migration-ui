// TR: LLD-SCR003
// Migration Artifact Manifest screen (UC_004, API_004)
// Route: ArtifactManifest, params: { executionId: string }
// Read-only immutable artifact manifest with restricted retrieval references.

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import { useAppDispatch } from '@/shared/hooks/useAppDispatch';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import { useTheme } from '@/shared/hooks/useTheme';
import { generateCorrelationId } from '@/shared/hooks/useCorrelationId';
import { fetchArtifacts, isRetryableArtifactError } from '@/features/migration/services';
import { openArtifactReference } from '@/features/migration/services/artifactRetrievalService';
import { clearArtifactState } from '@/features/migration/store';
import type { Api004Artifact, Api004ArtifactType } from '@/features/migration/types';
import { API_004_ARTIFACT_TYPE_LABELS } from '@/features/migration/types';
import {
  LoadingIndicator,
  ErrorAlert,
  IntegrityHash,
  InfoPanel,
  Button,
  Card,
  AccessibleLiveRegion,
} from '@/shared/ui';
import { isValidUuid } from '@/shared/utils/validators';
import type { Theme } from '@/shared/styles/theme';

// ─── Navigation Types ─────────────────────────────────────────────

type RootStackParamList = {
  MigrationSubmission: undefined;
  ExecutionStatus: { executionId: string };
  ArtifactManifest: { executionId: string };
  EvidenceManifest: { executionId: string };
};

type ScreenRouteProp = RouteProp<RootStackParamList, 'ArtifactManifest'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ArtifactManifest'>;

// ─── Helpers ──────────────────────────────────────────────────────

// TR: LLD-SCR003
const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  const value = bytes / Math.pow(1024, i);
  return `${value.toFixed(i > 0 ? 1 : 0)} ${units[i]}`;
};

// TR: LLD-SCR003
const getArtifactTypeLabel = (type: Api004ArtifactType): string => {
  return API_004_ARTIFACT_TYPE_LABELS[type] ?? type;
};

// TR: LLD-SCR003
const truncateHashForDisplay = (hash: string): string => {
  if (hash.length <= 24) return hash;
  return `${hash.slice(0, 16)}\u2026${hash.slice(-8)}`;
};

// ─── Artifact Card Component ─────────────────────────────────────

interface ArtifactCardProps {
  artifact: Api004Artifact;
  index: number;
  theme: Theme;
  onRetrieve: (artifact: Api004Artifact) => void;
}

// TR: LLD-SCR003
const ArtifactCard: React.FC<ArtifactCardProps> = React.memo(
  ({ artifact, index, theme, onRetrieve }) => {
    const hasRetrieval = Boolean(artifact.retrieval?.reference);
    const typeLabel = getArtifactTypeLabel(artifact.artifactType);

    return (
      <View
        style={[
          localStyles.artifactCard,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing[4],
            marginBottom: theme.spacing[3],
          },
        ]}
        accessibilityRole="text"
        accessibilityLabel={`Artifact ${index + 1}: ${artifact.name}, Type: ${typeLabel}`}
        testID={`scr003-artifact-${artifact.artifactId}`}
      >
        {/* Artifact Name */}
        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.typography.sizes.sm,
            fontWeight: theme.typography.weights.semibold,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[2],
          }}
          numberOfLines={2}
          testID={`scr003-artifact-name-${artifact.artifactId}`}
        >
          {artifact.name}
        </Text>

        {/* Type */}
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.xs,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[1],
          }}
          testID={`scr003-artifact-type-${artifact.artifactId}`}
        >
          Type: {typeLabel}
        </Text>

        {/* Size if available */}
        {artifact.sizeBytes != null && (
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[1],
            }}
          >
            Size: {formatBytes(artifact.sizeBytes)}
          </Text>
        )}

        {/* Content Type if available */}
        {artifact.contentType != null && (
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[1],
            }}
          >
            Content: {artifact.contentType}
          </Text>
        )}

        {/* Integrity Hash */}
        <View style={{ marginTop: theme.spacing[2], marginBottom: theme.spacing[2] }}>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[1],
            }}
          >
            Integrity
          </Text>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamilyMono,
            }}
            selectable
            numberOfLines={1}
            accessibilityLabel={`Integrity hash: ${artifact.integrityHash}`}
            testID={`scr003-artifact-hash-${artifact.artifactId}`}
          >
            {truncateHashForDisplay(artifact.integrityHash)}
          </Text>
        </View>

        {/* Availability status - non-colour-only indicator */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: theme.spacing[3],
          }}
          testID={`scr003-artifact-availability-${artifact.artifactId}`}
        >
          <Text
            style={{
              fontSize: theme.typography.sizes.xs,
              marginRight: theme.spacing[1],
            }}
            accessibilityLabel={hasRetrieval ? 'Available' : 'Restricted'}
          >
            {hasRetrieval ? '\u2705' : '\u{1F512}'}
          </Text>
          <Text
            style={{
              color: hasRetrieval ? theme.colors.success : theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {hasRetrieval ? 'Authorised retrieval reference' : 'Reference restricted'}
          </Text>
        </View>

        {/* Retrieval button */}
        <Pressable
          onPress={() => onRetrieve(artifact)}
          disabled={!hasRetrieval}
          accessibilityRole="button"
          accessibilityLabel={
            hasRetrieval
              ? `Retrieve ${artifact.name}`
              : `${artifact.name} unavailable`
          }
          accessibilityState={{ disabled: !hasRetrieval }}
          testID={`scr003-retrieve-${artifact.artifactId}`}
          style={[
            localStyles.retrieveButton,
            {
              backgroundColor: hasRetrieval
                ? theme.colors.primary
                : `${theme.colors.secondary}20`,
              borderRadius: theme.borderRadius.md,
              paddingVertical: theme.spacing[2],
              paddingHorizontal: theme.spacing[4],
              opacity: hasRetrieval ? 1 : 0.5,
            },
          ]}
        >
          <Text
            style={{
              color: hasRetrieval ? theme.colors.onPrimary : theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {hasRetrieval ? 'Retrieve' : 'Unavailable'}
          </Text>
        </Pressable>
      </View>
    );
  },
);

ArtifactCard.displayName = 'ArtifactCard';

// ─── Main Screen Component ───────────────────────────────────────

// TR: LLD-SCR003
const ArtifactManifestContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ScreenRouteProp>();
  const theme = useTheme();

  const { executionId } = route.params;
  const previousExecutionIdRef = useRef<string | null>(null);

  // Redux state
  const artifactState = useAppSelector((state) => state.artifacts);
  const requestControllerRef = useRef<AbortController | null>(null);
  const manifest = artifactState.data;
  const [retrievalError, setRetrievalError] = useState<string | null>(null);

  // TR: LLD-SCR003
  // Validate executionId format
  const isValidId = isValidUuid(executionId);

  // TR: LLD-SCR003
  // Clear previous manifest state when executionId changes
  useEffect(() => {
    if (previousExecutionIdRef.current !== null && previousExecutionIdRef.current !== executionId) {
      dispatch(clearArtifactState());
    }
    previousExecutionIdRef.current = executionId;
  }, [dispatch, executionId]);

  // TR: LLD-SCR003
  // Fetch on mount with valid executionId
  useEffect(() => {
    if (!isValidId) return;

    const controller = new AbortController();
    requestControllerRef.current = controller;
    fetchArtifacts(dispatch, executionId, generateCorrelationId(), controller.signal);
    return () => {
      controller.abort();
      dispatch(clearArtifactState());
    };
  }, [dispatch, executionId, isValidId]);

  // TR: LLD-SCR003
  // Retrieve artifact handler - only handles authorised references
  const handleRetrieve = useCallback(async (artifact: Api004Artifact) => {
    setRetrievalError(null);
    const opened = await openArtifactReference(artifact.retrieval.reference, { executionId, artifactId: artifact.artifactId });
    if (!opened) {
      setRetrievalError('This authorised artifact reference is unavailable. Please refresh and try again.');
    }
  }, [executionId]);

  // TR: LLD-SCR003
  // Retry handler - only for retryable failures
  const handleRetry = useCallback(() => {
    requestControllerRef.current?.abort();
    const controller = new AbortController();
    requestControllerRef.current = controller;
    fetchArtifacts(dispatch, executionId, generateCorrelationId(), controller.signal);
  }, [dispatch, executionId]);

  // Navigate back to execution status
  const handleGoToExecution = useCallback(() => {
    navigation.navigate('ExecutionStatus', { executionId });
  }, [navigation, executionId]);

  // Navigate to evidence manifest
  const handleGoToEvidence = useCallback(() => {
    navigation.navigate('EvidenceManifest', { executionId });
  }, [navigation, executionId]);

  // Render artifact item for FlatList
  const renderArtifactItem = useCallback(
    ({ item, index }: { item: Api004Artifact; index: number }) => (
      <ArtifactCard
        artifact={item}
        index={index}
        theme={theme}
        onRetrieve={handleRetrieve}
      />
    ),
    [theme, handleRetrieve],
  );

  const keyExtractor = useCallback(
    (item: Api004Artifact) => item.artifactId,
    [],
  );

  // ─── Invalid Execution ID ──────────────────────────────────────

  if (!isValidId) {
    return (
      <View
        style={[localStyles.centeredContainer, { backgroundColor: theme.colors.background }]}
        testID="scr003-invalid-id"
      >
        <View style={{ padding: theme.spacing[5], maxWidth: 400, width: '100%' }}>
          <ErrorAlert
            message="The execution identifier is invalid. Please navigate from a valid execution."
            code="INVALID_EXECUTION_ID"
            testID="scr003-invalid-id-error"
          />
          <View style={{ marginTop: theme.spacing[4] }}>
            <Button
              title="Back to Execution Status"
              onPress={handleGoToExecution}
              variant="outline"
              testID="scr003-invalid-id-back"
              accessibilityLabel="Back to execution status"
            />
          </View>
        </View>
      </View>
    );
  }

  // ─── Loading State ────────────────────────────────────────────────

  if (artifactState.loading && !manifest) {
    return (
      <View
        style={[localStyles.centeredContainer, { backgroundColor: theme.colors.background }]}
        testID="scr003-loading-container"
      >
        <AccessibleLiveRegion testID="scr003-loading-live">
          <LoadingIndicator
            message="Loading artifact manifest..."
            size="large"
            testID="scr003-loading"
          />
        </AccessibleLiveRegion>
      </View>
    );
  }

  // ─── Error State ──────────────────────────────────────────────────

  if (artifactState.error && !manifest) {
    const errorInfo = artifactState.error;
    const isAccessDenied = errorInfo.status === 401 || errorInfo.status === 403;
    const isNotFound = errorInfo.status === 404;
    const canRetry = isRetryableArtifactError(errorInfo.status);

    // TR: LLD-SCR003
    // Access-denied view for 401 or 403
    if (isAccessDenied) {
      return (
        <View
          style={[localStyles.centeredContainer, { backgroundColor: theme.colors.background }]}
          testID="scr003-access-denied"
        >
          <AccessibleLiveRegion testID="scr003-error-live">
            <View style={{ padding: theme.spacing[5], maxWidth: 400, width: '100%' }}>
              <ErrorAlert
                message={errorInfo.message}
                code={errorInfo.code ?? undefined}
                traceId={errorInfo.traceId ?? undefined}
                testID="scr003-access-denied-error"
              />
              <View style={{ marginTop: theme.spacing[4] }}>
                <Button
                  title="Back to Execution Status"
                  onPress={handleGoToExecution}
                  variant="outline"
                  testID="scr003-access-denied-back"
                  accessibilityLabel="Back to execution status"
                />
              </View>
            </View>
          </AccessibleLiveRegion>
        </View>
      );
    }

    // TR: LLD-SCR003
    // Not-found view for 404
    if (isNotFound) {
      return (
        <View
          style={[localStyles.centeredContainer, { backgroundColor: theme.colors.background }]}
          testID="scr003-not-found"
        >
          <AccessibleLiveRegion testID="scr003-error-live">
            <View style={{ padding: theme.spacing[5], maxWidth: 400, width: '100%' }}>
              <ErrorAlert
                message={errorInfo.message}
                code={errorInfo.code ?? undefined}
                traceId={errorInfo.traceId ?? undefined}
                testID="scr003-not-found-error"
              />
              <View style={{ marginTop: theme.spacing[4] }}>
                <Button
                  title="Back to Execution Status"
                  onPress={handleGoToExecution}
                  variant="outline"
                  testID="scr003-not-found-back"
                  accessibilityLabel="Back to execution status"
                />
              </View>
            </View>
          </AccessibleLiveRegion>
        </View>
      );
    }

    // TR: LLD-SCR003
    // Generic error with retry for retryable failures
    return (
      <View
        style={[localStyles.centeredContainer, { backgroundColor: theme.colors.background }]}
        testID="scr003-error"
      >
        <AccessibleLiveRegion testID="scr003-error-live">
          <View style={{ padding: theme.spacing[5], maxWidth: 400, width: '100%' }}>
            <ErrorAlert
              message={errorInfo.message}
              code={errorInfo.code ?? undefined}
              traceId={errorInfo.traceId ?? undefined}
              onRetry={canRetry ? handleRetry : undefined}
              testID="scr003-error-alert"
            />
            <View style={{ marginTop: theme.spacing[4] }}>
              <Button
                title="Back to Execution Status"
                onPress={handleGoToExecution}
                variant="outline"
                testID="scr003-error-back"
                accessibilityLabel="Back to execution status"
              />
            </View>
          </View>
        </AccessibleLiveRegion>
      </View>
    );
  }

  // ─── Empty State ──────────────────────────────────────────────────

  if (manifest && manifest.artifacts.length === 0) {
    return (
      <View
        style={[localStyles.fullContainer, { backgroundColor: theme.colors.background }]}
        testID="scr003-empty"
      >
        {/* Navigation Header */}
        <View
          style={[
            localStyles.navHeader,
            {
              padding: theme.spacing[5],
              borderBottomWidth: 1,
              borderBottomColor: theme.colors.border,
            },
          ]}
        >
          <Pressable
            onPress={handleGoToExecution}
            accessibilityRole="link"
            accessibilityLabel="Back to execution status"
            testID="scr003-empty-back"
            style={{ marginRight: theme.spacing[3] }}
          >
            <Text
              style={{
                color: theme.colors.primary,
                fontSize: theme.typography.sizes.md,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              {'\u2190'} Back
            </Text>
          </Pressable>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.lg,
              fontWeight: theme.typography.weights.bold,
              fontFamily: theme.typography.fontFamily,
              flex: 1,
            }}
            accessibilityRole="header"
          >
            Migration Artifact Manifest
          </Text>
        </View>

        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: theme.spacing[5],
          }}
        >
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.lg,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[2],
            }}
            testID="scr003-empty-title"
          >
            No authorised artifacts available
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
              textAlign: 'center',
              marginBottom: theme.spacing[4],
            }}
          >
            No authorised artifacts are currently available for this execution.
          </Text>
          <Button
            title="Back to Execution Status"
            onPress={handleGoToExecution}
            variant="outline"
            testID="scr003-empty-back-button"
            accessibilityLabel="Back to execution status"
          />
        </View>
      </View>
    );
  }

  if (!manifest) return null;

  // ─── Default State ────────────────────────────────────────────────

  return (
    <View
      style={[localStyles.fullContainer, { backgroundColor: theme.colors.background }]}
      testID="scr003-container"
    >
      {/* Navigation Header */}
      <View
        style={[
          localStyles.navHeader,
          {
            padding: theme.spacing[5],
            borderBottomWidth: 1,
            borderBottomColor: theme.colors.border,
          },
        ]}
      >
        <Pressable
          onPress={handleGoToExecution}
          accessibilityRole="link"
          accessibilityLabel="Back to execution status"
          testID="scr003-back"
          style={{ marginRight: theme.spacing[3] }}
        >
          <Text
            style={{
              color: theme.colors.primary,
              fontSize: theme.typography.sizes.md,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {'\u2190'} Back
          </Text>
        </Pressable>
        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.typography.sizes.lg,
            fontWeight: theme.typography.weights.bold,
            fontFamily: theme.typography.fontFamily,
            flex: 1,
          }}
          accessibilityRole="header"
          testID="scr003-title"
        >
          Migration Artifact Manifest
        </Text>
      </View>

      <FlatList
        data={manifest.artifacts}
        renderItem={renderArtifactItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={{ padding: theme.spacing[5] }}
        testID="scr003-artifact-list"
        ListHeaderComponent={
          <View>
            {/* Execution Context */}
            <View
              style={[
                localStyles.contextPanel,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderRadius: theme.borderRadius.md,
                  padding: theme.spacing[4],
                  marginBottom: theme.spacing[4],
                },
              ]}
              accessibilityRole="summary"
              testID="scr003-execution-context"
            >
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[1],
                }}
              >
                Execution ID
              </Text>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.sm,
                  fontFamily: theme.typography.fontFamilyMono,
                  marginBottom: theme.spacing[2],
                }}
                selectable
                testID="scr003-execution-id"
              >
                {manifest.executionId}
              </Text>
            </View>

            {/* Immutable Manifest Summary */}
            <View
              style={[
                localStyles.contextPanel,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderRadius: theme.borderRadius.md,
                  padding: theme.spacing[4],
                  marginBottom: theme.spacing[4],
                },
              ]}
              accessibilityRole="summary"
              testID="scr003-manifest-summary"
            >
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.md,
                  fontWeight: theme.typography.weights.semibold,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[3],
                }}
              >
                Immutable Manifest Summary
              </Text>

              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[1],
                }}
              >
                Publication Status
              </Text>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.sm,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[2],
                }}
                testID="scr003-publication-status"
              >
                {manifest.artifacts.length > 0 ? 'Published' : 'Pending'}
              </Text>

              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[1],
                }}
              >
                Total Artifacts
              </Text>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.sm,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[2],
                }}
                testID="scr003-artifact-count"
              >
                {manifest.artifacts.length}
              </Text>

              {/* Manifest Integrity Hash */}
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[1],
                }}
              >
                Manifest Integrity Hash
              </Text>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamilyMono,
                }}
                selectable
                numberOfLines={1}
                testID="scr003-manifest-hash"
              >
                {truncateHashForDisplay(manifest.artifactManifestHash)}
              </Text>
            </View>

            {/* Navigation Links */}
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                marginBottom: theme.spacing[4],
              }}
            >
              <Pressable
                onPress={handleGoToEvidence}
                accessibilityRole="link"
                accessibilityLabel="View authorised evidence"
                testID="scr003-link-evidence"
                style={{ marginRight: theme.spacing[4], marginBottom: theme.spacing[2] }}
              >
                <Text
                  style={{
                    color: theme.colors.primary,
                    fontSize: theme.typography.sizes.sm,
                    fontFamily: theme.typography.fontFamily,
                    textDecorationLine: 'underline',
                  }}
                >
                  View Authorised Evidence
                </Text>
              </Pressable>
              <Pressable
                onPress={handleGoToExecution}
                accessibilityRole="link"
                accessibilityLabel="Back to execution status"
                testID="scr003-link-execution"
                style={{ marginBottom: theme.spacing[2] }}
              >
                <Text
                  style={{
                    color: theme.colors.primary,
                    fontSize: theme.typography.sizes.sm,
                    fontFamily: theme.typography.fontFamily,
                    textDecorationLine: 'underline',
                  }}
                >
                  Back to Execution Status
                </Text>
              </Pressable>
            </View>

            {/* Restricted Access Notice */}
            <InfoPanel
              icon={'\u{1F512}'}
              title="Restricted Access"
              message="Artifact retrieval uses authorised signed or restricted references. Access is role-controlled and each retrieval request is recorded through standard audit and correlation controls."
              variant="warning"
              testID="scr003-restricted-notice"
            />

            {retrievalError ? (
              <ErrorAlert message={retrievalError} testID="scr003-retrieval-error" />
            ) : null}

            {/* Artifact List Title */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: theme.spacing[5],
                marginBottom: theme.spacing[3],
              }}
            >
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.md,
                  fontWeight: theme.typography.weights.semibold,
                  fontFamily: theme.typography.fontFamily,
                }}
              >
                Authorised Artifact List
              </Text>
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                }}
                testID="scr003-artifact-count-label"
              >
                {manifest.artifacts.length} published artifact{manifest.artifacts.length !== 1 ? 's' : ''}
              </Text>
            </View>
          </View>
        }
      />
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────

const localStyles = StyleSheet.create({
  fullContainer: {
    flex: 1,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contextPanel: {
    borderWidth: 1,
  },
  artifactCard: {
    borderWidth: 1,
  },
  retrieveButton: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },
});

export default ArtifactManifestContainer;
