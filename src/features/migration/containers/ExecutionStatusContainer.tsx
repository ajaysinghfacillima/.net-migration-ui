// TR: LLD-SCR002
// Migration Execution Status screen (UC_002, API_002, UC_003)
// Route: ExecutionStatus, params: { executionId: string }

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import { useAppDispatch } from '@/shared/hooks/useAppDispatch';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import { useTheme } from '@/shared/hooks/useTheme';
import { generateCorrelationId } from '@/shared/hooks/useCorrelationId';
import { fetchExecutionStatus } from '@/features/migration/services/executionStatusService';
import { cancelExecution } from '@/features/migration/services/cancellationService';
import {
  clearExecutionStatus,
} from '@/features/migration/store/executionStatusSlice';
import {
  clearCancellationState,
} from '@/features/migration/store/cancellationSlice';
import type {
  MigrationExecution,
  PhaseResult,
  Finding,
  ExecutionState,
} from '@/features/migration/types';
import { isTerminalState } from '@/features/migration/types';
import { isValidUuid } from '@/shared/utils/validators';
import { isValidCancellationReason } from '@/shared/utils/validators';
import {
  StatusBadge,
  LoadingIndicator,
  ErrorAlert,
  AccessibleLiveRegion,
  Card,
  InfoPanel,
  SectionHeader,
} from '@/shared/ui';

// ─── Constants ───────────────────────────────────────────────────

// TR: LLD-SCR002-CANCEL
const CANCELLATION_REASON_MAX_LENGTH = 2000;

// ─── Navigation Types ─────────────────────────────────────────────

type RootStackParamList = {
  MigrationSubmission: undefined;
  ExecutionStatus: { executionId: string };
  ArtifactManifest: { executionId: string };
  EvidenceManifest: { executionId: string };
  CancelMigration: { executionId: string };
};

type ScreenRouteProp = RouteProp<RootStackParamList, 'ExecutionStatus'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ExecutionStatus'>;

// ─── Helpers ──────────────────────────────────────────────────────

// TR: LLD-SCR002-STATUS
const getStatusVariant = (
  state: ExecutionState,
): 'success' | 'warning' | 'error' | 'info' | 'neutral' => {
  switch (state) {
    case 'Completed':
      return 'success';
    case 'CompletedWithWarnings':
      return 'warning';
    case 'Failed':
    case 'Cancelled':
    case 'TimedOut':
      return 'error';
    case 'Submitted':
      return 'neutral';
    case 'Ingesting':
    case 'BaselineCapturing':
    case 'Analysing':
    case 'Planning':
    case 'Transforming':
    case 'Building':
    case 'Remediating':
    case 'Testing':
    case 'Validating':
      return 'info';
    default:
      return 'neutral';
  }
};

// TR: LLD-SCR002-PHASE-STATUS
const getPhaseStatusVariant = (
  status: string,
): 'success' | 'warning' | 'error' | 'info' | 'neutral' => {
  switch (status) {
    case 'Succeeded':
    case 'Completed':
      return 'success';
    case 'SucceededWithWarnings':
    case 'CompletedWithWarnings':
      return 'warning';
    case 'Failed':
    case 'Cancelled':
    case 'Blocked':
    case 'TimedOut':
      return 'error';
    case 'InProgress':
    case 'Retrying':
      return 'info';
    case 'NotStarted':
    case 'Scheduled':
    case 'Skipped':
    default:
      return 'neutral';
  }
};

// TR: LLD-SCR002-SEVERITY
const getSeverityVariant = (
  severity: string,
): 'success' | 'warning' | 'error' | 'info' | 'neutral' => {
  switch (severity) {
    case 'Critical':
    case 'High':
      return 'error';
    case 'Medium':
      return 'warning';
    case 'Low':
      return 'info';
    case 'Info':
    default:
      return 'neutral';
  }
};

const formatTimestamp = (iso: string | null | undefined): string => {
  if (!iso) return '--';
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
};

// ─── Component ────────────────────────────────────────────────────

const ExecutionStatusContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ScreenRouteProp>();
  const theme = useTheme();

  const { executionId } = route.params;

  // TR: LLD-SCR002-VALIDATE
  const isValidExecutionId = useMemo(() => isValidUuid(executionId), [executionId]);

  // Redux state
  const executionState = useAppSelector((state) => state.executionStatus);
  const cancellationState = useAppSelector((state) => state.cancellation);
  const execution = executionState.data;

  // Local UI state
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(new Set());
  const [expandedFindings, setExpandedFindings] = useState<Set<string>>(new Set());
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [cancelReasonError, setCancelReasonError] = useState<string | null>(null);
  const [cancellationSubmitted, setCancellationSubmitted] = useState(false);
  const [submittedReason, setSubmittedReason] = useState<string | null>(null);
  const requestControllerRef = useRef<AbortController | null>(null);
  const cancelControllerRef = useRef<AbortController | null>(null);
  const cancellationPollRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadExecutionStatus = useCallback(() => {
    if (!isValidExecutionId) return;
    requestControllerRef.current?.abort();
    const controller = new AbortController();
    requestControllerRef.current = controller;
    fetchExecutionStatus(dispatch, executionId, generateCorrelationId(), true, true, controller.signal);
  }, [dispatch, executionId, isValidExecutionId]);

  // TR: LLD-SCR002-FETCH
  useEffect(() => {
    if (!isValidExecutionId) return;
    loadExecutionStatus();
    return () => {
      requestControllerRef.current?.abort();
      cancelControllerRef.current?.abort();
      if (cancellationPollRef.current) clearTimeout(cancellationPollRef.current);
      dispatch(clearExecutionStatus());
      dispatch(clearCancellationState());
    };
  }, [dispatch, loadExecutionStatus]);

  useEffect(() => {
    const cancellationIsPersisted = cancellationSubmitted || execution?.cancellation?.requested === true;
    if (!cancellationIsPersisted || !execution || isTerminalState(execution.state)) return;
    cancellationPollRef.current = setTimeout(() => loadExecutionStatus(), 2000);
    return () => { if (cancellationPollRef.current) clearTimeout(cancellationPollRef.current); };
  }, [cancellationSubmitted, execution?.cancellation?.requested, execution?.state, execution, loadExecutionStatus]);

  // Refresh handler
  const handleRefresh = useCallback(() => {
    loadExecutionStatus();
  }, [loadExecutionStatus]);

  // Toggle phase expansion
  const togglePhase = useCallback((phaseKey: string) => {
    setExpandedPhases((prev) => {
      const next = new Set(prev);
      if (next.has(phaseKey)) {
        next.delete(phaseKey);
      } else {
        next.add(phaseKey);
      }
      return next;
    });
  }, []);

  // Toggle finding expansion
  const toggleFinding = useCallback((findingId: string) => {
    setExpandedFindings((prev) => {
      const next = new Set(prev);
      if (next.has(findingId)) {
        next.delete(findingId);
      } else {
        next.add(findingId);
      }
      return next;
    });
  }, []);

  // TR: LLD-SCR002-CANCEL-HANDLER
  const handleCancel = useCallback(async () => {
    const trimmed = cancelReason.trim();
    const validation = isValidCancellationReason(trimmed);
    if (!validation.valid) {
      setCancelReasonError(validation.error);
      return;
    }
    setCancelReasonError(null);
    const correlationId = generateCorrelationId();
    cancelControllerRef.current?.abort();
    const controller = new AbortController();
    cancelControllerRef.current = controller;
    const cancelled = await cancelExecution(dispatch, executionId, trimmed, correlationId, controller.signal);
    if (!cancelled) return;
    // Retain the reason and disable resubmission only after API_003 succeeds.
    setCancellationSubmitted(true);
    setSubmittedReason(trimmed);
    // Refresh status after cancellation
    loadExecutionStatus();
  }, [dispatch, executionId, cancelReason, loadExecutionStatus]);

  // Handle cancel reason changes
  const handleCancelReasonChange = useCallback((text: string) => {
    setCancelReason(text);
    if (cancelReasonError) {
      setCancelReasonError(null);
    }
  }, [cancelReasonError]);

  // Navigate to artifact manifest
  const handleViewArtifacts = useCallback(() => {
    navigation.navigate('ArtifactManifest', { executionId });
  }, [navigation, executionId]);

  // Navigate to evidence manifest
  const handleViewEvidence = useCallback(() => {
    navigation.navigate('EvidenceManifest', { executionId });
  }, [navigation, executionId]);

  // Derived values
  const isTerminal = useMemo(
    () => (execution ? isTerminalState(execution.state) : false),
    [execution],
  );

  const phaseResults = execution?.phaseResults ?? [];
  const findings = execution?.findings ?? [];

  const currentPhase = useMemo<PhaseResult | undefined>(() => {
    if (phaseResults.length === 0) return undefined;
    return phaseResults.find((p) => p.status === 'InProgress') ?? phaseResults[phaseResults.length - 1];
  }, [phaseResults]);

  const findingSummary = useMemo(() => {
    const counts = { critical: 0, high: 0, medium: 0, low: 0, info: 0, total: findings.length };
    for (const f of findings) {
      switch (f.severity) {
        case 'Critical': counts.critical++; break;
        case 'High': counts.high++; break;
        case 'Medium': counts.medium++; break;
        case 'Low': counts.low++; break;
        case 'Info': counts.info++; break;
      }
    }
    return counts;
  }, [findings]);

  // TR: LLD-SCR002-ARTIFACT-AUTH
  const hasArtifactAccess = useMemo(() => {
    if (!execution) return false;
    if (execution.capabilities && !execution.capabilities.canViewArtifacts) return false;
    return execution.artifacts.length > 0 &&
      execution.artifacts.some((a) => a.retrievalReference != null);
  }, [execution]);

  // TR: LLD-SCR002-EVIDENCE-AUTH
  const hasEvidenceAccess = useMemo(() => {
    if (!execution) return false;
    if (execution.capabilities && !execution.capabilities.canViewEvidence) return false;
    return execution.evidence.manifestAvailable &&
      execution.evidence.evidenceReference != null;
  }, [execution]);

  const cancellationCharCount = cancelReason.trim().length;

  // ─── Invalid Execution ID ────────────────────────────────────────
  // TR: LLD-SCR002-VALIDATE
  if (!isValidExecutionId) {
    return (
      <View style={[styles.centeredContainer, { backgroundColor: theme.colors.background }]}>
        <ErrorAlert
          message="Invalid execution identifier. The execution ID must be a valid UUID."
          code="INVALID_EXECUTION_ID"
          testID="scr002-invalid-id"
        />
      </View>
    );
  }

  // ─── Loading State ────────────────────────────────────────────────

  if (executionState.loading && !execution) {
    return (
      <View
        style={[styles.centeredContainer, { backgroundColor: theme.colors.background }]}
        testID="scr002-loading-container"
      >
        <AccessibleLiveRegion announcement="Loading execution status" testID="scr002-loading-live">
          <LoadingIndicator
            message="Loading execution status..."
            size="large"
            testID="scr002-loading"
          />
        </AccessibleLiveRegion>
      </View>
    );
  }

  // ─── Error State (no cached data) ────────────────────────────────

  if (executionState.error && !execution) {
    return (
      <View style={[styles.centeredContainer, { backgroundColor: theme.colors.background }]}>
        <AccessibleLiveRegion announcement="Error loading execution status" testID="scr002-error-live">
          <ErrorAlert
            message={executionState.error.message}
            code={executionState.error.code ?? undefined}
            traceId={executionState.error.traceId ?? undefined}
            onRetry={handleRefresh}
            testID="scr002-error"
          />
        </AccessibleLiveRegion>
      </View>
    );
  }

  if (!execution) return null;

  // ─── Default State ────────────────────────────────────────────────

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={[styles.contentContainer, { padding: theme.spacing[5] }]}
      testID="scr002-scroll"
      accessibilityLabel="Migration execution status details"
    >
      {/* Navigation Header */}
      <View style={[styles.navHeader, { marginBottom: theme.spacing[5] }]}>
        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.typography.sizes.xl,
            fontWeight: theme.typography.weights.bold,
            fontFamily: theme.typography.fontFamily,
            flex: 1,
          }}
          accessibilityRole="header"
          testID="scr002-title"
        >
          Migration Execution Status
        </Text>
        <Pressable
          onPress={handleRefresh}
          accessibilityRole="button"
          accessibilityLabel="Refresh execution status"
          testID="scr002-refresh"
          style={[
            styles.secondaryButton,
            {
              borderColor: theme.colors.primary,
              borderRadius: theme.borderRadius.md,
              paddingVertical: theme.spacing[2],
              paddingHorizontal: theme.spacing[4],
            },
          ]}
        >
          {executionState.loading ? (
            <ActivityIndicator size="small" color={theme.colors.primary} testID="scr002-refresh-spinner" />
          ) : (
            <Text
              style={{
                color: theme.colors.primary,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.semibold,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              Refresh
            </Text>
          )}
        </Pressable>
      </View>

      {/* Inline refresh error (stale data retained) */}
      {executionState.error && execution && (
        <AccessibleLiveRegion announcement="Refresh failed" testID="scr002-inline-error-live">
          <View
            style={[
              styles.errorPanel,
              {
                backgroundColor: `${theme.colors.error}10`,
                borderColor: theme.colors.error,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing[4],
                marginBottom: theme.spacing[4],
              },
            ]}
            accessibilityRole="alert"
            testID="scr002-inline-error"
          >
            <Text
              style={{
                color: theme.colors.error,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.semibold,
                fontFamily: theme.typography.fontFamily,
                marginBottom: theme.spacing[1],
              }}
            >
              Refresh failed
            </Text>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.sm,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              {executionState.error.message}
            </Text>
            {executionState.error.traceId && (
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamilyMono,
                  marginTop: theme.spacing[1],
                }}
                testID="scr002-inline-error-trace"
              >
                Trace: {executionState.error.traceId}
              </Text>
            )}
          </View>
        </AccessibleLiveRegion>
      )}

      {/* Execution Header */}
      <View style={{ marginBottom: theme.spacing[4] }}>
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.xs,
            fontFamily: theme.typography.fontFamily,
          }}
        >
          Execution ID
        </Text>
        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.typography.sizes.sm,
            fontWeight: theme.typography.weights.medium,
            fontFamily: theme.typography.fontFamilyMono,
            marginBottom: theme.spacing[2],
          }}
          accessibilityLabel={`Execution ID: ${execution.executionId}`}
          testID="scr002-execution-id"
          selectable
        >
          {execution.executionId}
        </Text>
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.xs,
            fontFamily: theme.typography.fontFamily,
          }}
        >
          Last Updated: {formatTimestamp(execution.updatedAt)}
        </Text>
      </View>

      {/* Status Badge */}
      <AccessibleLiveRegion
        announcement={`Execution state: ${execution.state}`}
        testID="scr002-state-live"
      >
        <View style={[styles.badgeRow, { marginBottom: theme.spacing[3] }]}>
          <StatusBadge
            status={execution.state}
            variant={getStatusVariant(execution.state)}
            testID="scr002-status-badge"
          />
          {isTerminal && (
            <View style={{ marginLeft: theme.spacing[2] }}>
              <StatusBadge
                status="Terminal"
                variant={execution.state === 'Completed' ? 'success' : 'error'}
                size="sm"
                testID="scr002-terminal-badge"
              />
            </View>
          )}
        </View>
      </AccessibleLiveRegion>

      {/* Terminal Reason */}
      {isTerminal && execution.terminalReason && (
        <View
          style={[
            styles.terminalReasonPanel,
            {
              backgroundColor: `${
                execution.state === 'Completed' ? theme.colors.success : theme.colors.error
              }10`,
              borderColor: execution.state === 'Completed' ? theme.colors.success : theme.colors.error,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[3],
              marginBottom: theme.spacing[4],
            },
          ]}
          accessibilityRole="alert"
          testID="scr002-terminal-reason"
        >
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[1],
            }}
          >
            Terminal Reason
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {execution.terminalReason}
          </Text>
        </View>
      )}

      {/* Disclaimer */}
      <InfoPanel
        title="Disclaimer"
        message="Technical execution status only. This screen does not grant business, UAT, security-risk, operational, release, or production approval."
        variant="warning"
        testID="scr002-disclaimer"
      />

      <View style={{ marginBottom: theme.spacing[5] }} />

      {/* Execution Metadata */}
      <SectionHeader title="Execution Metadata" testID="scr002-metadata-header" />
      <View
        style={[
          styles.summaryGrid,
          { marginBottom: theme.spacing[5], marginTop: theme.spacing[3] },
        ]}
      >
        {/* Source Info */}
        <Card title="Source" testID="scr002-source-card">
          {execution.repositoryFingerprint && (
            <>
              <Text style={cardLabelStyle(theme)}>Repository Fingerprint</Text>
              <Text style={cardValueStyle(theme)} numberOfLines={1} testID="scr002-repo-fingerprint">
                {execution.repositoryFingerprint}
              </Text>
            </>
          )}
          {execution.inputCommit && (
            <>
              <Text style={cardLabelStyle(theme)}>Input Commit</Text>
              <Text style={cardValueStyle(theme)} numberOfLines={1} testID="scr002-input-commit">
                {execution.inputCommit}
              </Text>
            </>
          )}
          {!execution.repositoryFingerprint && !execution.inputCommit && (
            <Text style={cardValueStyle(theme)}>--</Text>
          )}
        </Card>

        {/* Execution Profile */}
        <Card title="Execution Profile" testID="scr002-profile-card">
          <Text style={cardLabelStyle(theme)}>Profile ID</Text>
          <Text style={cardValueStyle(theme)} numberOfLines={1} testID="scr002-profile-id">
            {execution.executionProfile.profileId}
          </Text>
          <Text style={cardLabelStyle(theme)}>Version</Text>
          <Text style={cardValueStyle(theme)} testID="scr002-profile-version">
            {execution.executionProfile.version}
          </Text>
        </Card>

        {/* Timestamps */}
        <Card title="Timestamps" testID="scr002-timestamps-card">
          <Text style={cardLabelStyle(theme)}>Created</Text>
          <Text style={cardValueStyle(theme)}>{formatTimestamp(execution.createdAt)}</Text>
          <Text style={cardLabelStyle(theme)}>Updated</Text>
          <Text style={cardValueStyle(theme)}>{formatTimestamp(execution.updatedAt)}</Text>
        </Card>

        {/* Trace Info */}
        <Card title="Trace" testID="scr002-trace-card">
          <Text style={cardLabelStyle(theme)}>Trace ID</Text>
          <Text
            style={[cardValueStyle(theme), { fontFamily: theme.typography.fontFamilyMono }]}
            numberOfLines={1}
            selectable
            testID="scr002-trace-id"
          >
            {execution.traceId}
          </Text>
        </Card>
      </View>

      {/* Cancellation Info (from API_002 response) */}
      {execution.cancellation?.requested && (
        <View
          style={{
            backgroundColor: `${theme.colors.warning}10`,
            borderColor: theme.colors.warning,
            borderWidth: 1,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing[3],
            marginBottom: theme.spacing[4],
          }}
          accessibilityRole="alert"
          testID="scr002-cancellation-info"
        >
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
              marginBottom: theme.spacing[1],
            }}
          >
            Cancellation Requested
          </Text>
          {execution.cancellation.requestedAt && (
            <Text style={{ color: theme.colors.textSecondary, fontSize: theme.typography.sizes.xs, fontFamily: theme.typography.fontFamily }}>
              Requested at: {formatTimestamp(execution.cancellation.requestedAt)}
            </Text>
          )}
          {execution.cancellation.requestStatus && (
            <Text style={{ color: theme.colors.textSecondary, fontSize: theme.typography.sizes.xs, fontFamily: theme.typography.fontFamily }}>
              Status: {execution.cancellation.requestStatus}
            </Text>
          )}
        </View>
      )}

      {/* Phase Outcomes */}
      <SectionHeader title="Phase Outcomes" testID="scr002-phases-header" />

      {phaseResults.length === 0 ? (
        <View style={{ marginTop: theme.spacing[3], marginBottom: theme.spacing[5] }}>
          <InfoPanel
            title="No Phase Results"
            message="Phase results will appear as execution progresses."
            variant="info"
            testID="scr002-phases-empty"
          />
        </View>
      ) : (
        <View style={{ marginBottom: theme.spacing[5], marginTop: theme.spacing[3] }}>
          {/* Phase Timeline */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            accessibilityRole="list"
            style={{ marginBottom: theme.spacing[3] }}
          >
            {phaseResults.map((phase, index) => {
              const phaseKey = `${phase.phase}-${phase.attempt}`;
              return (
                <View
                  key={phaseKey}
                  style={[
                    styles.timelineItem,
                    {
                      marginRight: theme.spacing[2],
                      padding: theme.spacing[3],
                      backgroundColor: theme.colors.surface,
                      borderColor: theme.colors.border,
                      borderRadius: theme.borderRadius.md,
                      minWidth: 120,
                    },
                  ]}
                  accessibilityRole="text"
                  accessibilityLabel={`Phase ${index + 1}: ${phase.phase}, Status: ${phase.status}, Attempt: ${phase.attempt}`}
                >
                  <StatusBadge status={phase.status} variant={getPhaseStatusVariant(phase.status)} size="sm" />
                  <Text
                    style={{
                      color: theme.colors.text,
                      fontSize: theme.typography.sizes.xs,
                      fontWeight: theme.typography.weights.medium,
                      fontFamily: theme.typography.fontFamily,
                      marginTop: theme.spacing[2],
                    }}
                    numberOfLines={2}
                  >
                    {phase.phase}
                  </Text>
                </View>
              );
            })}
          </ScrollView>

          {/* Current Phase */}
          {currentPhase && (
            <View
              style={[
                styles.currentPhaseCard,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.primary,
                  borderRadius: theme.borderRadius.md,
                  padding: theme.spacing[4],
                  marginBottom: theme.spacing[3],
                },
              ]}
              accessibilityRole="summary"
              accessibilityLabel={`Current phase: ${currentPhase.phase}`}
              testID="scr002-current-phase"
            >
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.md,
                  fontWeight: theme.typography.weights.semibold,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[2],
                }}
              >
                Current Phase: {currentPhase.phase}
              </Text>
              <StatusBadge
                status={currentPhase.status}
                variant={getPhaseStatusVariant(currentPhase.status)}
                size="sm"
              />
              {currentPhase.summary && (
                <Text
                  style={{
                    color: theme.colors.textSecondary,
                    fontSize: theme.typography.sizes.sm,
                    fontFamily: theme.typography.fontFamily,
                    marginTop: theme.spacing[2],
                  }}
                >
                  {currentPhase.summary}
                </Text>
              )}
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginTop: theme.spacing[2],
                }}
              >
                Attempt: {currentPhase.attempt} | Findings: {currentPhase.findingCount}
              </Text>
            </View>
          )}

          {/* Phase Detail List */}
          {phaseResults.map((phase) => {
            const phaseKey = `${phase.phase}-${phase.attempt}`;
            const isExpanded = expandedPhases.has(phaseKey);
            return (
              <View key={phaseKey} style={{ marginBottom: theme.spacing[2] }}>
                <Pressable
                  onPress={() => togglePhase(phaseKey)}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: isExpanded }}
                  accessibilityLabel={`Phase: ${phase.phase}, Status: ${phase.status}, Attempt: ${phase.attempt}. Tap to ${isExpanded ? 'collapse' : 'expand'}`}
                  testID={`scr002-phase-${phaseKey}`}
                  style={[
                    styles.expandableHeader,
                    {
                      backgroundColor: theme.colors.surface,
                      borderColor: theme.colors.border,
                      borderRadius: theme.borderRadius.md,
                      padding: theme.spacing[3],
                    },
                  ]}
                >
                  <View style={styles.expandableHeaderContent}>
                    <Text
                      style={{
                        color: theme.colors.text,
                        fontSize: theme.typography.sizes.sm,
                        fontWeight: theme.typography.weights.medium,
                        fontFamily: theme.typography.fontFamily,
                        flex: 1,
                      }}
                    >
                      {phase.phase} (Attempt {phase.attempt})
                    </Text>
                    <StatusBadge status={phase.status} variant={getPhaseStatusVariant(phase.status)} size="sm" />
                    <Text
                      style={{
                        color: theme.colors.textSecondary,
                        fontSize: theme.typography.sizes.sm,
                        fontFamily: theme.typography.fontFamily,
                        marginLeft: theme.spacing[2],
                      }}
                    >
                      {isExpanded ? '\u25B2' : '\u25BC'}
                    </Text>
                  </View>
                </Pressable>
                {isExpanded && (
                  <View
                    style={{
                      backgroundColor: theme.colors.surface,
                      borderColor: theme.colors.border,
                      borderBottomWidth: 1,
                      borderLeftWidth: 1,
                      borderRightWidth: 1,
                      borderBottomLeftRadius: theme.borderRadius.md,
                      borderBottomRightRadius: theme.borderRadius.md,
                      padding: theme.spacing[3],
                    }}
                    testID={`scr002-phase-detail-${phaseKey}`}
                  >
                    <Text style={cardLabelStyle(theme)}>Started</Text>
                    <Text style={cardValueStyle(theme)}>{formatTimestamp(phase.startedAt)}</Text>
                    <Text style={cardLabelStyle(theme)}>Completed</Text>
                    <Text style={cardValueStyle(theme)}>{formatTimestamp(phase.completedAt)}</Text>
                    <Text style={cardLabelStyle(theme)}>Findings</Text>
                    <Text style={cardValueStyle(theme)}>{phase.findingCount}</Text>
                    {phase.summary && (
                      <>
                        <Text style={cardLabelStyle(theme)}>Summary</Text>
                        <Text style={cardValueStyle(theme)}>{phase.summary}</Text>
                      </>
                    )}
                    {phase.checkpointReference && (
                      <>
                        <Text style={cardLabelStyle(theme)}>Checkpoint</Text>
                        <Text style={[cardValueStyle(theme), { fontFamily: theme.typography.fontFamilyMono }]} numberOfLines={1}>
                          {phase.checkpointReference}
                        </Text>
                      </>
                    )}
                  </View>
                )}
              </View>
            );
          })}
        </View>
      )}

      {/* Findings */}
      <SectionHeader title="Findings" testID="scr002-findings-header" />

      {findings.length === 0 ? (
        <View style={{ marginTop: theme.spacing[3], marginBottom: theme.spacing[5] }}>
          <InfoPanel
            title="No Findings"
            message="No findings recorded."
            variant="info"
            testID="scr002-findings-empty"
          />
        </View>
      ) : (
        <View style={{ marginBottom: theme.spacing[5], marginTop: theme.spacing[3] }}>
          {/* Findings Summary */}
          <View
            style={[
              styles.findingsPanel,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing[4],
                marginBottom: theme.spacing[3],
              },
            ]}
            accessibilityRole="summary"
            accessibilityLabel="Findings summary"
            testID="scr002-findings-summary"
          >
            <View style={styles.findingsCountRow}>
              <Text style={{ color: theme.colors.error, fontSize: theme.typography.sizes.sm, fontFamily: theme.typography.fontFamily, marginRight: theme.spacing[3] }}>
                Critical: {findingSummary.critical}
              </Text>
              <Text style={{ color: theme.colors.warning, fontSize: theme.typography.sizes.sm, fontFamily: theme.typography.fontFamily, marginRight: theme.spacing[3] }}>
                High: {findingSummary.high}
              </Text>
              <Text style={{ color: theme.colors.info, fontSize: theme.typography.sizes.sm, fontFamily: theme.typography.fontFamily, marginRight: theme.spacing[3] }}>
                Medium: {findingSummary.medium}
              </Text>
              <Text style={{ color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm, fontFamily: theme.typography.fontFamily }}>
                Low: {findingSummary.low} | Info: {findingSummary.info}
              </Text>
            </View>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing[1],
              }}
            >
              Total: {findingSummary.total}
            </Text>
          </View>

          {/* Findings List */}
          {findings.map((finding) => {
            const isExpanded = expandedFindings.has(finding.findingId);
            return (
              <View key={finding.findingId} style={{ marginBottom: theme.spacing[2] }}>
                <Pressable
                  onPress={() => toggleFinding(finding.findingId)}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: isExpanded }}
                  accessibilityLabel={`Finding: ${finding.message}, Severity: ${finding.severity}`}
                  testID={`scr002-finding-${finding.findingId}`}
                  style={[
                    styles.expandableHeader,
                    {
                      backgroundColor: theme.colors.surface,
                      borderColor: theme.colors.border,
                      borderRadius: theme.borderRadius.md,
                      padding: theme.spacing[3],
                    },
                  ]}
                >
                  <View style={styles.expandableHeaderContent}>
                    <Text
                      style={{
                        color: theme.colors.text,
                        fontSize: theme.typography.sizes.sm,
                        fontWeight: theme.typography.weights.medium,
                        fontFamily: theme.typography.fontFamily,
                        flex: 1,
                      }}
                      numberOfLines={1}
                    >
                      {finding.message}
                    </Text>
                    <StatusBadge
                      status={finding.severity}
                      variant={getSeverityVariant(finding.severity)}
                      size="sm"
                    />
                  </View>
                </Pressable>
                {isExpanded && (
                  <View
                    style={{
                      backgroundColor: theme.colors.surface,
                      borderColor: theme.colors.border,
                      borderBottomWidth: 1,
                      borderLeftWidth: 1,
                      borderRightWidth: 1,
                      borderBottomLeftRadius: theme.borderRadius.md,
                      borderBottomRightRadius: theme.borderRadius.md,
                      padding: theme.spacing[3],
                    }}
                    testID={`scr002-finding-detail-${finding.findingId}`}
                  >
                    <Text style={cardLabelStyle(theme)}>Category</Text>
                    <Text style={cardValueStyle(theme)}>{finding.category}</Text>
                    <Text style={cardLabelStyle(theme)}>Status</Text>
                    <Text style={cardValueStyle(theme)}>{finding.status}</Text>
                    {finding.phase && (
                      <>
                        <Text style={cardLabelStyle(theme)}>Phase</Text>
                        <Text style={cardValueStyle(theme)}>{finding.phase}</Text>
                      </>
                    )}
                    {finding.evidenceReference && (
                      <>
                        <Text style={cardLabelStyle(theme)}>Evidence Reference</Text>
                        <Text style={[cardValueStyle(theme), { fontFamily: theme.typography.fontFamilyMono }]} numberOfLines={1}>
                          {finding.evidenceReference}
                        </Text>
                      </>
                    )}
                  </View>
                )}
              </View>
            );
          })}
        </View>
      )}

      {/* Artifact Section - only shown when authorized */}
      {hasArtifactAccess && (
        <View
          style={[
            styles.manifestPanel,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[4],
              marginBottom: theme.spacing[3],
            },
          ]}
          accessibilityRole="summary"
          testID="scr002-artifact-panel"
        >
          <View style={styles.manifestRow}>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: theme.typography.sizes.md,
                fontWeight: theme.typography.weights.semibold,
                fontFamily: theme.typography.fontFamily,
                flex: 1,
              }}
            >
              Artifacts ({execution.artifacts.length})
            </Text>
            <Pressable
              onPress={handleViewArtifacts}
              accessibilityRole="button"
              accessibilityLabel="View artifacts"
              testID="scr002-view-artifacts"
              style={[
                styles.primaryButton,
                {
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.borderRadius.md,
                  paddingVertical: theme.spacing[2],
                  paddingHorizontal: theme.spacing[4],
                },
              ]}
            >
              <Text
                style={{
                  color: theme.colors.onPrimary,
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.semibold,
                  fontFamily: theme.typography.fontFamily,
                }}
              >
                View Artifacts
              </Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Evidence Section - only shown when authorized */}
      {hasEvidenceAccess && (
        <View
          style={[
            styles.manifestPanel,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[4],
              marginBottom: theme.spacing[5],
            },
          ]}
          accessibilityRole="summary"
          testID="scr002-evidence-panel"
        >
          <View style={styles.manifestRow}>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: theme.typography.sizes.md,
                fontWeight: theme.typography.weights.semibold,
                fontFamily: theme.typography.fontFamily,
                flex: 1,
              }}
            >
              Evidence
            </Text>
            <Pressable
              onPress={handleViewEvidence}
              accessibilityRole="button"
              accessibilityLabel="View evidence"
              testID="scr002-view-evidence"
              style={[
                styles.primaryButton,
                {
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.borderRadius.md,
                  paddingVertical: theme.spacing[2],
                  paddingHorizontal: theme.spacing[4],
                },
              ]}
            >
              <Text
                style={{
                  color: theme.colors.onPrimary,
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.semibold,
                  fontFamily: theme.typography.fontFamily,
                }}
              >
                View Evidence
              </Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Cancellation Section */}
      {!isTerminal && (execution?.capabilities ? execution.capabilities.canCancel : execution?.cancellation?.permissions?.canCancel === true) && !cancellationState.loading && (
        <View
          style={[
            styles.cancellationSection,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing[4],
              marginBottom: theme.spacing[5],
            },
          ]}
          testID="scr002-cancellation-section"
        >
          <SectionHeader title="Cancellation" testID="scr002-cancel-header" />

          {cancellationSubmitted && cancellationState.data ? (
            <AccessibleLiveRegion
              announcement="Cancellation request submitted successfully"
              testID="scr002-cancel-success-live"
            >
              <View testID="scr002-cancel-success">
                <Text
                  style={{
                    color: theme.colors.success,
                    fontSize: theme.typography.sizes.sm,
                    fontWeight: theme.typography.weights.semibold,
                    fontFamily: theme.typography.fontFamily,
                    marginBottom: theme.spacing[2],
                    marginTop: theme.spacing[3],
                  }}
                >
                  Cancellation request submitted successfully.
                </Text>
                <Text
                  style={{
                    color: theme.colors.textSecondary,
                    fontSize: theme.typography.sizes.sm,
                    fontFamily: theme.typography.fontFamily,
                    marginBottom: theme.spacing[2],
                  }}
                >
                  The execution status will update when controlled termination processing completes.
                </Text>
                {submittedReason && (
                  <>
                    <Text style={cardLabelStyle(theme)}>Submitted Reason</Text>
                    <Text style={cardValueStyle(theme)}>{submittedReason}</Text>
                  </>
                )}
                <Text style={[cardLabelStyle(theme), { marginTop: theme.spacing[2] }]}>Trace ID</Text>
                <Text
                  style={[cardValueStyle(theme), { fontFamily: theme.typography.fontFamilyMono }]}
                  numberOfLines={1}
                  selectable
                >
                  {cancellationState.data.traceId}
                </Text>
              </View>
            </AccessibleLiveRegion>
          ) : (
            <View style={{ marginTop: theme.spacing[3] }}>
              {!showCancelDialog ? (
                <Pressable
                  onPress={() => setShowCancelDialog(true)}
                  accessibilityRole="button"
                  accessibilityLabel="Cancel execution"
                  testID="scr002-cancel-button"
                  style={[
                    styles.primaryButton,
                    {
                      backgroundColor: theme.colors.error,
                      borderRadius: theme.borderRadius.md,
                      paddingVertical: theme.spacing[3],
                      paddingHorizontal: theme.spacing[5],
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: theme.colors.onPrimary,
                      fontSize: theme.typography.sizes.sm,
                      fontWeight: theme.typography.weights.semibold,
                      fontFamily: theme.typography.fontFamily,
                    }}
                  >
                    Cancel Execution
                  </Text>
                </Pressable>
              ) : (
                <View testID="scr002-cancel-dialog">
                  <Text
                    style={{
                      color: theme.colors.text,
                      fontSize: theme.typography.sizes.sm,
                      fontWeight: theme.typography.weights.medium,
                      fontFamily: theme.typography.fontFamily,
                      marginBottom: theme.spacing[2],
                    }}
                  >
                    Cancellation Reason
                  </Text>
                  <TextInput
                    value={cancelReason}
                    onChangeText={handleCancelReasonChange}
              placeholder="Provide a reason for cancellation (1–2,000 characters)"
                    placeholderTextColor={theme.colors.placeholder}
                    accessibilityLabel="Cancellation reason"
                    accessibilityHint={`Enter a reason between 1 and ${CANCELLATION_REASON_MAX_LENGTH} characters`}
                    testID="scr002-cancel-reason"
                    multiline
                    numberOfLines={3}
                    maxLength={CANCELLATION_REASON_MAX_LENGTH}
                    style={{
                      color: theme.colors.text,
                      borderColor: cancelReasonError ? theme.colors.error : theme.colors.border,
                      borderWidth: 1,
                      borderRadius: theme.borderRadius.md,
                      padding: theme.spacing[3],
                      fontSize: theme.typography.sizes.sm,
                      fontFamily: theme.typography.fontFamily,
                      backgroundColor: theme.colors.background,
                      marginBottom: theme.spacing[1],
                      minHeight: 80,
                      textAlignVertical: 'top',
                    }}
                  />

                  {/* Character counter */}
                  <Text
                    style={{
                      color: cancellationCharCount > CANCELLATION_REASON_MAX_LENGTH
                        ? theme.colors.error
                        : theme.colors.textSecondary,
                      fontSize: theme.typography.sizes.xs,
                      fontFamily: theme.typography.fontFamily,
                      textAlign: 'right',
                      marginBottom: theme.spacing[2],
                    }}
                    testID="scr002-cancel-char-count"
                  >
                    {cancellationCharCount} / {CANCELLATION_REASON_MAX_LENGTH}
                  </Text>

                  {/* Validation error */}
                  {cancelReasonError && (
                    <View
                      style={{
                        backgroundColor: `${theme.colors.error}10`,
                        borderColor: theme.colors.error,
                        borderWidth: 1,
                        borderRadius: theme.borderRadius.md,
                        padding: theme.spacing[3],
                        marginBottom: theme.spacing[3],
                      }}
                      accessibilityRole="alert"
                      testID="scr002-cancel-validation-error"
                    >
                      <Text
                        style={{
                          color: theme.colors.error,
                          fontSize: theme.typography.sizes.sm,
                          fontFamily: theme.typography.fontFamily,
                        }}
                      >
                        {cancelReasonError}
                      </Text>
                    </View>
                  )}

                  {/* API error */}
                  {cancellationState.error && (
                    <AccessibleLiveRegion announcement="Cancellation failed" testID="scr002-cancel-error-live">
                      <View
                        style={{
                          backgroundColor: `${theme.colors.error}10`,
                          borderColor: theme.colors.error,
                          borderWidth: 1,
                          borderRadius: theme.borderRadius.md,
                          padding: theme.spacing[3],
                          marginBottom: theme.spacing[3],
                        }}
                        accessibilityRole="alert"
                        testID="scr002-cancel-error"
                      >
                        <Text
                          style={{
                            color: theme.colors.error,
                            fontSize: theme.typography.sizes.sm,
                            fontFamily: theme.typography.fontFamily,
                          }}
                        >
                          {typeof cancellationState.error === 'string' ? cancellationState.error : cancellationState.error.message}
                        </Text>
                      </View>
                    </AccessibleLiveRegion>
                  )}

                  <View style={styles.buttonRow}>
                    <Pressable
                      onPress={() => {
                        setShowCancelDialog(false);
                        setCancelReason('');
                        setCancelReasonError(null);
                      }}
                      accessibilityRole="button"
                      accessibilityLabel="Dismiss cancellation"
                      testID="scr002-cancel-dismiss"
                      style={[
                        styles.secondaryButton,
                        {
                          borderColor: theme.colors.secondary,
                          borderRadius: theme.borderRadius.md,
                          paddingVertical: theme.spacing[3],
                          paddingHorizontal: theme.spacing[5],
                          marginRight: theme.spacing[3],
                        },
                      ]}
                    >
                      <Text
                        style={{
                          color: theme.colors.secondary,
                          fontSize: theme.typography.sizes.sm,
                          fontWeight: theme.typography.weights.semibold,
                          fontFamily: theme.typography.fontFamily,
                        }}
                      >
                        Dismiss
                      </Text>
                    </Pressable>
                    <Pressable
                      onPress={handleCancel}
                      disabled={cancellationState.loading}
                      accessibilityRole="button"
                      accessibilityLabel="Confirm cancellation"
                      accessibilityState={{ disabled: cancellationState.loading }}
                      testID="scr002-cancel-confirm"
                      style={[
                        styles.primaryButton,
                        {
                          backgroundColor: cancellationState.loading
                            ? `${theme.colors.error}40`
                            : theme.colors.error,
                          borderRadius: theme.borderRadius.md,
                          paddingVertical: theme.spacing[3],
                          paddingHorizontal: theme.spacing[5],
                          flex: 1,
                        },
                      ]}
                    >
                      {cancellationState.loading ? (
                        <ActivityIndicator size="small" color={theme.colors.onPrimary} testID="scr002-cancel-loading" />
                      ) : (
                        <Text
                          style={{
                            color: theme.colors.onPrimary,
                            fontSize: theme.typography.sizes.sm,
                            fontWeight: theme.typography.weights.semibold,
                            fontFamily: theme.typography.fontFamily,
                          }}
                        >
                          Confirm Cancellation
                        </Text>
                      )}
                    </Pressable>
                  </View>
                </View>
              )}
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
};

// ─── Style Helpers ───────────────────────────────────────────────

const cardLabelStyle = (theme: ReturnType<typeof useTheme>) => ({
  color: theme.colors.textSecondary,
  fontSize: theme.typography.sizes.xs,
  fontFamily: theme.typography.fontFamily,
  marginTop: theme.spacing[1],
});

const cardValueStyle = (theme: ReturnType<typeof useTheme>) => ({
  color: theme.colors.text,
  fontSize: theme.typography.sizes.sm,
  fontFamily: theme.typography.fontFamily,
  marginBottom: theme.spacing[1],
});

// ─── Styles ───────────────────────────────────────────────────────

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorPanel: {
    borderWidth: 1,
  },
  navHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  terminalReasonPanel: {
    borderWidth: 1,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  timelineItem: {
    borderWidth: 1,
    alignItems: 'center',
  },
  currentPhaseCard: {
    borderWidth: 2,
  },
  expandableHeader: {
    borderWidth: 1,
  },
  expandableHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  findingsPanel: {
    borderWidth: 1,
  },
  findingsCountRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  manifestPanel: {
    borderWidth: 1,
  },
  manifestRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cancellationSection: {
    borderWidth: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  primaryButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ExecutionStatusContainer;
