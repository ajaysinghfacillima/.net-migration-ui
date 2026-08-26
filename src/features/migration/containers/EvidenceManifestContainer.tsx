// TR: LLD-SCR004
// Migration Evidence Manifest screen (UC_005, API_005)
// Route: EvidenceManifest, params: { executionId: string }
// Read-only immutable evidence manifest with integrity hashes.

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Clipboard,
  FlatList,
  Pressable,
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
import { fetchEvidence, isRetryableEvidenceError } from '@/features/migration/services';
import { clearEvidenceState } from '@/features/migration/store';
import type { Api005EvidenceItem } from '@/features/migration/types';
import {
  LoadingIndicator,
  ErrorAlert,
  InfoPanel,
  Button,
  AccessibleLiveRegion,
} from '@/shared/ui';
import { isValidUuid } from '@/shared/utils/validators';
import type { Theme } from '@/shared/styles/theme';

// ─── Navigation Types ─────────────────────────────────────────────

// TR: LLD-SCR004
type RootStackParamList = {
  MigrationSubmission: undefined;
  ExecutionStatus: { executionId: string };
  ArtifactManifest: { executionId: string };
  EvidenceManifest: { executionId: string };
};

type ScreenRouteProp = RouteProp<RootStackParamList, 'EvidenceManifest'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'EvidenceManifest'>;

// ─── Evidence Categories ──────────────────────────────────────────

// TR: LLD-SCR004
type EvidenceCategory = 'All' | 'Source acquisition' | 'Validation' | 'Build and test' | 'Terminal decision';

// TR: LLD-SCR004
const EVIDENCE_CATEGORIES: EvidenceCategory[] = [
  'All',
  'Source acquisition',
  'Validation',
  'Build and test',
  'Terminal decision',
];

// TR: LLD-SCR004
const categoryMatchesFilter = (evidenceType: string, filter: EvidenceCategory): boolean => {
  if (filter === 'All') return true;
  const normalized = evidenceType.toLowerCase();
  switch (filter) {
    case 'Source acquisition':
      return normalized.includes('source') || normalized.includes('acquisition');
    case 'Validation':
      return normalized.includes('validation') || normalized.includes('analysis');
    case 'Build and test':
      return normalized.includes('build') || normalized.includes('test');
    case 'Terminal decision':
      return normalized.includes('terminal') || normalized.includes('decision') || normalized.includes('report');
    default:
      return true;
  }
};

// ─── Helpers ──────────────────────────────────────────────────────

// TR: LLD-SCR004
const formatTimestamp = (iso: string): string => {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
};

// TR: LLD-SCR004
const truncateHashForDisplay = (hash: string): string => {
  if (hash.length <= 24) return hash;
  return `${hash.slice(0, 16)}\u2026${hash.slice(-8)}`;
};

// ─── Evidence Item Card Component ────────────────────────────────

// TR: LLD-SCR004
interface EvidenceItemCardProps {
  item: Api005EvidenceItem;
  index: number;
  theme: Theme;
  isSelected: boolean;
  onSelect: (index: number) => void;
  onCopyHash: (hash: string) => void;
}

// TR: LLD-SCR004
const EvidenceItemCard: React.FC<EvidenceItemCardProps> = React.memo(
  ({ item, index, theme, isSelected, onSelect, onCopyHash }) => {
    return (
      <Pressable
        onPress={() => onSelect(index)}
        accessibilityRole="button"
        accessibilityLabel={`Evidence item ${index + 1}: ${item.evidenceType}, ${item.description}`}
        accessibilityState={{ selected: isSelected }}
        testID={`scr004-evidence-item-${index}`}
        style={[
          localStyles.evidenceCard,
          {
            backgroundColor: isSelected
              ? `${theme.colors.primary}08`
              : theme.colors.surface,
            borderColor: isSelected ? theme.colors.primary : theme.colors.border,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing[4],
            marginBottom: theme.spacing[3],
          },
        ]}
      >
        {/* Evidence Type */}
        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.typography.sizes.sm,
            fontWeight: theme.typography.weights.semibold,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[1],
          }}
          numberOfLines={1}
          testID={`scr004-evidence-type-${index}`}
        >
          {item.evidenceType}
        </Text>

        {/* Description */}
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.xs,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[2],
          }}
          numberOfLines={2}
          testID={`scr004-evidence-desc-${index}`}
        >
          {item.description}
        </Text>

        {/* Timestamp */}
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.xs,
            fontFamily: theme.typography.fontFamily,
            marginBottom: theme.spacing[2],
          }}
        >
          Created: {formatTimestamp(item.createdAtUtc)}
        </Text>

        {/* Integrity Hash */}
        <View style={{ marginBottom: theme.spacing[2] }}>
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
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: theme.typography.sizes.xs,
                fontFamily: theme.typography.fontFamilyMono,
                flex: 1,
              }}
              selectable
              numberOfLines={1}
              accessibilityLabel={`Integrity hash: ${item.integrityHash}`}
              testID={`scr004-evidence-hash-${index}`}
            >
              {truncateHashForDisplay(item.integrityHash)}
            </Text>
            <Pressable
              onPress={() => onCopyHash(item.integrityHash)}
              accessibilityRole="button"
              accessibilityLabel={`Copy integrity hash for ${item.evidenceType}`}
              testID={`scr004-copy-item-hash-${index}`}
              style={{
                paddingHorizontal: theme.spacing[2],
                paddingVertical: theme.spacing[1],
                marginLeft: theme.spacing[2],
              }}
            >
              <Text
                style={{
                  color: theme.colors.primary,
                  fontSize: theme.typography.sizes.xs,
                  fontWeight: theme.typography.weights.semibold,
                  fontFamily: theme.typography.fontFamily,
                }}
              >
                Copy
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Restricted Retrieval Reference indicator */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
          testID={`scr004-evidence-retrieval-${index}`}
        >
          <Text
            style={{
              fontSize: theme.typography.sizes.xs,
              marginRight: theme.spacing[1],
            }}
            accessibilityLabel="Restricted"
          >
            {'\u{1F512}'}
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            Restricted retrieval reference
          </Text>
        </View>
      </Pressable>
    );
  },
);

EvidenceItemCard.displayName = 'EvidenceItemCard';

// ─── Record Detail Panel Component ──────────────────────────────

// TR: LLD-SCR004
interface RecordDetailPanelProps {
  item: Api005EvidenceItem;
  index: number;
  theme: Theme;
  onCopyHash: (hash: string) => void;
  onDismiss: () => void;
}

// TR: LLD-SCR004
const RecordDetailPanel: React.FC<RecordDetailPanelProps> = React.memo(
  ({ item, index, theme, onCopyHash, onDismiss }) => {
    return (
      <View
        style={[
          localStyles.detailPanel,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.primary,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing[4],
            marginBottom: theme.spacing[4],
          },
        ]}
        accessibilityRole="summary"
        accessibilityLabel={`Detail for evidence item: ${item.evidenceType}`}
        testID="scr004-detail-panel"
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing[3] }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            Evidence Detail
          </Text>
          <Pressable
            onPress={onDismiss}
            accessibilityRole="button"
            accessibilityLabel="Close detail panel"
            testID="scr004-detail-dismiss"
            style={{
              paddingHorizontal: theme.spacing[2],
              paddingVertical: theme.spacing[1],
            }}
          >
            <Text
              style={{
                color: theme.colors.primary,
                fontSize: theme.typography.sizes.sm,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              Close
            </Text>
          </Pressable>
        </View>

        {/* Evidence Type */}
        <Text style={detailLabelStyle(theme)}>Evidence Type</Text>
        <Text style={detailValueStyle(theme)} testID="scr004-detail-type">
          {item.evidenceType}
        </Text>

        {/* Description */}
        <Text style={detailLabelStyle(theme)}>Description</Text>
        <Text style={detailValueStyle(theme)} testID="scr004-detail-description">
          {item.description}
        </Text>

        {/* Timestamp */}
        <Text style={detailLabelStyle(theme)}>Created At (UTC)</Text>
        <Text style={detailValueStyle(theme)} testID="scr004-detail-timestamp">
          {formatTimestamp(item.createdAtUtc)}
        </Text>

        {/* Integrity Hash - full, selectable, with copy button */}
        <Text style={detailLabelStyle(theme)}>Integrity Hash</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing[2] }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamilyMono,
              flex: 1,
            }}
            selectable
            accessibilityLabel={`Full integrity hash: ${item.integrityHash}`}
            testID="scr004-detail-hash"
          >
            {item.integrityHash}
          </Text>
          <Pressable
            onPress={() => onCopyHash(item.integrityHash)}
            accessibilityRole="button"
            accessibilityLabel="Copy integrity hash to clipboard"
            testID="scr004-detail-copy-hash"
            style={{
              paddingHorizontal: theme.spacing[3],
              paddingVertical: theme.spacing[2],
              backgroundColor: `${theme.colors.primary}10`,
              borderRadius: theme.borderRadius.md,
              marginLeft: theme.spacing[2],
            }}
          >
            <Text
              style={{
                color: theme.colors.primary,
                fontSize: theme.typography.sizes.xs,
                fontWeight: theme.typography.weights.semibold,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              Copy
            </Text>
          </Pressable>
        </View>

        {/* Restricted Retrieval Reference */}
        <Text style={detailLabelStyle(theme)}>Retrieval Reference</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing[1] }}>
          <Text
            style={{
              fontSize: theme.typography.sizes.xs,
              marginRight: theme.spacing[1],
            }}
          >
            {'\u{1F512}'}
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              fontFamily: theme.typography.fontFamily,
            }}
            testID="scr004-detail-retrieval"
          >
            Restricted — {item.restrictedRetrievalReference}
          </Text>
        </View>
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.xs,
            fontFamily: theme.typography.fontFamily,
            fontStyle: 'italic',
          }}
        >
          Access is subject to authorisation controls.
        </Text>
      </View>
    );
  },
);

RecordDetailPanel.displayName = 'RecordDetailPanel';

// ─── Style Helpers ───────────────────────────────────────────────

// TR: LLD-SCR004
const detailLabelStyle = (theme: Theme) => ({
  color: theme.colors.textSecondary,
  fontSize: theme.typography.sizes.xs,
  fontFamily: theme.typography.fontFamily,
  marginTop: theme.spacing[2],
  marginBottom: theme.spacing[1],
});

// TR: LLD-SCR004
const detailValueStyle = (theme: Theme) => ({
  color: theme.colors.text,
  fontSize: theme.typography.sizes.sm,
  fontFamily: theme.typography.fontFamily,
  marginBottom: theme.spacing[1],
});

// ─── Main Screen Component ───────────────────────────────────────

// TR: LLD-SCR004
const EvidenceManifestContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ScreenRouteProp>();
  const theme = useTheme();

  const { executionId } = route.params;
  const previousExecutionIdRef = useRef<string | null>(null);

  // Redux state
  const evidenceState = useAppSelector((state) => state.evidence);
  const requestControllerRef = useRef<AbortController | null>(null);
  const manifest = evidenceState.data;

  // Local UI state
  const [selectedCategory, setSelectedCategory] = useState<EvidenceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);

  // TR: LLD-SCR004
  // Validate executionId format
  const isValidId = isValidUuid(executionId);

  // TR: LLD-SCR004
  // Clear previous manifest state when executionId changes
  useEffect(() => {
    if (previousExecutionIdRef.current !== null && previousExecutionIdRef.current !== executionId) {
      dispatch(clearEvidenceState());
    }
    previousExecutionIdRef.current = executionId;
  }, [dispatch, executionId]);

  // TR: LLD-SCR004
  // Fetch on mount with valid executionId
  useEffect(() => {
    if (!isValidId) return;

    const controller = new AbortController();
    requestControllerRef.current = controller;
    fetchEvidence(dispatch, executionId, generateCorrelationId(), controller.signal);
    return () => {
      controller.abort();
      dispatch(clearEvidenceState());
    };
  }, [dispatch, executionId, isValidId]);

  // TR: LLD-SCR004
  // Filtered evidence items
  const filteredItems = useMemo<Api005EvidenceItem[]>(() => {
    if (!manifest?.evidenceItems) return [];
    let items = manifest.evidenceItems;

    // Category filter
    if (selectedCategory !== 'All') {
      items = items.filter((item) => categoryMatchesFilter(item.evidenceType, selectedCategory));
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      items = items.filter(
        (item) =>
          item.evidenceType.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.integrityHash.toLowerCase().includes(query),
      );
    }

    return items;
  }, [manifest?.evidenceItems, selectedCategory, searchQuery]);

  // Selected item detail
  const selectedItem = useMemo<Api005EvidenceItem | undefined>(() => {
    if (selectedItemIndex === null || !filteredItems.length) return undefined;
    return filteredItems[selectedItemIndex];
  }, [selectedItemIndex, filteredItems]);

  // ─── Handlers ──────────────────────────────────────────────────

  // TR: LLD-SCR004
  const handleRetry = useCallback(() => {
    requestControllerRef.current?.abort();
    const controller = new AbortController();
    requestControllerRef.current = controller;
    fetchEvidence(dispatch, executionId, generateCorrelationId(), controller.signal);
  }, [dispatch, executionId]);

  // TR: LLD-SCR004
  const handleGoToExecution = useCallback(() => {
    navigation.navigate('ExecutionStatus', { executionId });
  }, [navigation, executionId]);

  // TR: LLD-SCR004
  const handleGoToArtifacts = useCallback(() => {
    navigation.navigate('ArtifactManifest', { executionId });
  }, [navigation, executionId]);

  // TR: LLD-SCR004
  const handleSelectItem = useCallback((index: number) => {
    setSelectedItemIndex((prev) => (prev === index ? null : index));
  }, []);

  // TR: LLD-SCR004
  const handleDismissDetail = useCallback(() => {
    setSelectedItemIndex(null);
  }, []);

  // TR: LLD-SCR004
  const handleCopyHash = useCallback((hash: string) => {
    try {
      Clipboard.setString(hash);
    } catch {
      // Clipboard may not be available in all environments
    }
  }, []);

  // Render evidence item for FlatList
  const renderEvidenceItem = useCallback(
    ({ item, index }: { item: Api005EvidenceItem; index: number }) => (
      <EvidenceItemCard
        item={item}
        index={index}
        theme={theme}
        isSelected={selectedItemIndex === index}
        onSelect={handleSelectItem}
        onCopyHash={handleCopyHash}
      />
    ),
    [theme, selectedItemIndex, handleSelectItem, handleCopyHash],
  );

  // API_005 supplies an immutable integrity hash for each evidence record.
  const keyExtractor = useCallback((item: Api005EvidenceItem, index: number) => `${item.evidenceType}|${item.createdAtUtc}|${item.integrityHash}|${index}`, []);

  // ─── Invalid Execution ID ──────────────────────────────────────

  if (!isValidId) {
    return (
      <View
        style={[localStyles.centeredContainer, { backgroundColor: theme.colors.background }]}
        testID="scr004-invalid-id"
      >
        <View style={{ padding: theme.spacing[5], maxWidth: 400, width: '100%' }}>
          <ErrorAlert
            message="The execution identifier is invalid. Please navigate from a valid execution."
            code="INVALID_EXECUTION_ID"
            testID="scr004-invalid-id-error"
          />
          <View style={{ marginTop: theme.spacing[4] }}>
            <Button
              title="Back to Execution Status"
              onPress={handleGoToExecution}
              variant="outline"
              testID="scr004-invalid-id-back"
              accessibilityLabel="Back to execution status"
            />
          </View>
        </View>
      </View>
    );
  }

  // ─── Loading State ────────────────────────────────────────────────

  if (evidenceState.loading && !manifest) {
    return (
      <View
        style={[localStyles.centeredContainer, { backgroundColor: theme.colors.background }]}
        testID="scr004-loading-container"
      >
        <AccessibleLiveRegion testID="scr004-loading-live">
          <LoadingIndicator
            message="Loading evidence manifest..."
            size="large"
            testID="scr004-loading"
          />
        </AccessibleLiveRegion>
      </View>
    );
  }

  // ─── Error State ──────────────────────────────────────────────────

  if (evidenceState.error && !manifest) {
    const errorInfo = evidenceState.error;
    const isAccessDenied = errorInfo.status === 401 || errorInfo.status === 403;
    const isNotFound = errorInfo.status === 404;
    const isUnavailable = errorInfo.status === 409;
    const canRetry = isRetryableEvidenceError(errorInfo.status);

    // TR: LLD-SCR004
    // Access-denied view for 401 or 403
    if (isAccessDenied) {
      return (
        <View
          style={[localStyles.centeredContainer, { backgroundColor: theme.colors.background }]}
          testID="scr004-access-denied"
        >
          <AccessibleLiveRegion testID="scr004-error-live">
            <View style={{ padding: theme.spacing[5], maxWidth: 400, width: '100%' }}>
              <ErrorAlert
                message={errorInfo.message}
                code={errorInfo.code ?? undefined}
                traceId={errorInfo.traceId ?? undefined}
                testID="scr004-access-denied-error"
              />
              <View style={{ marginTop: theme.spacing[4] }}>
                <Button
                  title="Back to Execution Status"
                  onPress={handleGoToExecution}
                  variant="outline"
                  testID="scr004-access-denied-back"
                  accessibilityLabel="Back to execution status"
                />
              </View>
            </View>
          </AccessibleLiveRegion>
        </View>
      );
    }

    // TR: LLD-SCR004
    // Not-found view for 404
    if (isNotFound) {
      return (
        <View
          style={[localStyles.centeredContainer, { backgroundColor: theme.colors.background }]}
          testID="scr004-not-found"
        >
          <AccessibleLiveRegion testID="scr004-error-live">
            <View style={{ padding: theme.spacing[5], maxWidth: 400, width: '100%' }}>
              <ErrorAlert
                message={errorInfo.message}
                code={errorInfo.code ?? undefined}
                traceId={errorInfo.traceId ?? undefined}
                testID="scr004-not-found-error"
              />
              <View style={{ marginTop: theme.spacing[4] }}>
                <Button
                  title="Back to Execution Status"
                  onPress={handleGoToExecution}
                  variant="outline"
                  testID="scr004-not-found-back"
                  accessibilityLabel="Back to execution status"
                />
              </View>
            </View>
          </AccessibleLiveRegion>
        </View>
      );
    }

    // TR: LLD-SCR004
    // Evidence unavailable view for 409
    if (isUnavailable) {
      return (
        <View
          style={[localStyles.centeredContainer, { backgroundColor: theme.colors.background }]}
          testID="scr004-unavailable"
        >
          <AccessibleLiveRegion testID="scr004-error-live">
            <View style={{ padding: theme.spacing[5], maxWidth: 400, width: '100%' }}>
              <ErrorAlert
                message={errorInfo.message}
                code={errorInfo.code ?? undefined}
                traceId={errorInfo.traceId ?? undefined}
                testID="scr004-unavailable-error"
              />
              <View style={{ marginTop: theme.spacing[4] }}>
                <Button
                  title="Back to Execution Status"
                  onPress={handleGoToExecution}
                  variant="outline"
                  testID="scr004-unavailable-back"
                  accessibilityLabel="Back to execution status"
                />
              </View>
            </View>
          </AccessibleLiveRegion>
        </View>
      );
    }

    // TR: LLD-SCR004
    // Generic error with retry for retryable failures
    return (
      <View
        style={[localStyles.centeredContainer, { backgroundColor: theme.colors.background }]}
        testID="scr004-error"
      >
        <AccessibleLiveRegion testID="scr004-error-live">
          <View style={{ padding: theme.spacing[5], maxWidth: 400, width: '100%' }}>
            <ErrorAlert
              message={errorInfo.message}
              code={errorInfo.code ?? undefined}
              traceId={errorInfo.traceId ?? undefined}
              onRetry={canRetry ? handleRetry : undefined}
              testID="scr004-error-alert"
            />
            <View style={{ marginTop: theme.spacing[4] }}>
              <Button
                title="Back to Execution Status"
                onPress={handleGoToExecution}
                variant="outline"
                testID="scr004-error-back"
                accessibilityLabel="Back to execution status"
              />
            </View>
          </View>
        </AccessibleLiveRegion>
      </View>
    );
  }

  // ─── Empty State ──────────────────────────────────────────────────

  if (manifest && manifest.evidenceItems.length === 0) {
    return (
      <View
        style={[localStyles.fullContainer, { backgroundColor: theme.colors.background }]}
        testID="scr004-empty"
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
            testID="scr004-empty-back"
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
            Migration Evidence Manifest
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
            testID="scr004-empty-title"
          >
            No evidence records available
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
            No evidence records are currently available for this execution.
          </Text>
          <Button
            title="Back to Execution Status"
            onPress={handleGoToExecution}
            variant="outline"
            testID="scr004-empty-back-button"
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
      testID="scr004-container"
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
          testID="scr004-back"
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
          testID="scr004-title"
        >
          Migration Evidence Manifest
        </Text>
      </View>

      <FlatList
        data={filteredItems}
        renderItem={renderEvidenceItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={{ padding: theme.spacing[5] }}
        testID="scr004-evidence-list"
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
              testID="scr004-execution-context"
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
                testID="scr004-execution-id"
              >
                {manifest.executionId}
              </Text>

              {manifest.terminalState && (
                <>
                  <Text
                    style={{
                      color: theme.colors.textSecondary,
                      fontSize: theme.typography.sizes.xs,
                      fontFamily: theme.typography.fontFamily,
                      marginBottom: theme.spacing[1],
                    }}
                  >
                    Terminal State
                  </Text>
                  <Text
                    style={{
                      color: theme.colors.text,
                      fontSize: theme.typography.sizes.sm,
                      fontFamily: theme.typography.fontFamily,
                      marginBottom: theme.spacing[2],
                    }}
                    testID="scr004-terminal-state"
                  >
                    {manifest.terminalState}
                  </Text>
                </>
              )}

              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[1],
                }}
              >
                Repository Fingerprint
              </Text>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamilyMono,
                  marginBottom: theme.spacing[2],
                }}
                selectable
                testID="scr004-repo-fingerprint"
              >
                {manifest.repositoryFingerprint}
              </Text>

              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[1],
                }}
              >
                Execution Profile
              </Text>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                }}
                testID="scr004-profile"
              >
                {manifest.executionProfile.profileId} v{manifest.executionProfile.version}
              </Text>
            </View>

            {/* Integrity Summary */}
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
              testID="scr004-integrity-summary"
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
                Integrity Summary
              </Text>

              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[1],
                }}
              >
                Manifest Hash ({manifest.integrity.hashAlgorithm})
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing[2] }}>
                <Text
                  style={{
                    color: theme.colors.text,
                    fontSize: theme.typography.sizes.xs,
                    fontFamily: theme.typography.fontFamilyMono,
                    flex: 1,
                  }}
                  selectable
                  accessibilityLabel={`Manifest hash: ${manifest.integrity.manifestHash}`}
                  testID="scr004-manifest-hash"
                >
                  {truncateHashForDisplay(manifest.integrity.manifestHash)}
                </Text>
                <Pressable
                  onPress={() => handleCopyHash(manifest.integrity.manifestHash)}
                  accessibilityRole="button"
                  accessibilityLabel="Copy manifest hash"
                  testID="scr004-copy-manifest-hash"
                  style={{
                    paddingHorizontal: theme.spacing[3],
                    paddingVertical: theme.spacing[2],
                    backgroundColor: `${theme.colors.primary}10`,
                    borderRadius: theme.borderRadius.md,
                    marginLeft: theme.spacing[2],
                  }}
                >
                  <Text
                    style={{
                      color: theme.colors.primary,
                      fontSize: theme.typography.sizes.xs,
                      fontWeight: theme.typography.weights.semibold,
                      fontFamily: theme.typography.fontFamily,
                    }}
                  >
                    Copy
                  </Text>
                </Pressable>
              </View>

              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[1],
                }}
              >
                Profile Integrity Hash
              </Text>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamilyMono,
                  marginBottom: theme.spacing[2],
                }}
                selectable
                testID="scr004-profile-hash"
              >
                {truncateHashForDisplay(manifest.executionProfile.integrityHash)}
              </Text>

              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[1],
                }}
              >
                Evidence Manifest ID
              </Text>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamilyMono,
                  marginBottom: theme.spacing[2],
                }}
                selectable
                testID="scr004-manifest-id"
              >
                {manifest.evidenceManifestId}
              </Text>

              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  fontFamily: theme.typography.fontFamily,
                  marginBottom: theme.spacing[1],
                }}
              >
                Total Evidence Items
              </Text>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.sm,
                  fontFamily: theme.typography.fontFamily,
                }}
                testID="scr004-evidence-count"
              >
                {manifest.evidenceItems.length}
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
                onPress={handleGoToArtifacts}
                accessibilityRole="link"
                accessibilityLabel="View authorised artifacts"
                testID="scr004-link-artifacts"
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
                  View Authorised Artifacts
                </Text>
              </Pressable>
              <Pressable
                onPress={handleGoToExecution}
                accessibilityRole="link"
                accessibilityLabel="Back to execution status"
                testID="scr004-link-execution"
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
              message="Evidence retrieval uses restricted references. Access is role-controlled and each retrieval request is recorded through standard audit and correlation controls."
              variant="warning"
              testID="scr004-restricted-notice"
            />

            {/* Detail Panel (shown when an item is selected) */}
            {selectedItem && selectedItemIndex !== null && (
              <View style={{ marginTop: theme.spacing[4] }}>
                <RecordDetailPanel
                  item={selectedItem}
                  index={selectedItemIndex}
                  theme={theme}
                  onCopyHash={handleCopyHash}
                  onDismiss={handleDismissDetail}
                />
              </View>
            )}

            {/* Category Filter */}
            <View style={{ marginTop: theme.spacing[4], marginBottom: theme.spacing[4] }}>
              <View style={localStyles.categoryRow}>
                {EVIDENCE_CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <Pressable
                      key={category}
                      onPress={() => setSelectedCategory(category)}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: isSelected }}
                      accessibilityLabel={`Filter by ${category}`}
                      testID={`scr004-filter-${category.replace(/\s+/g, '-').toLowerCase()}`}
                      style={{
                        backgroundColor: isSelected
                          ? `${theme.colors.primary}20`
                          : theme.colors.surface,
                        borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                        borderWidth: 1,
                        borderRadius: theme.borderRadius.full,
                        paddingHorizontal: theme.spacing[3],
                        paddingVertical: theme.spacing[2],
                        marginRight: theme.spacing[2],
                        marginBottom: theme.spacing[2],
                      }}
                    >
                      <Text
                        style={{
                          color: isSelected ? theme.colors.primary : theme.colors.text,
                          fontSize: theme.typography.sizes.xs,
                          fontWeight: isSelected
                            ? theme.typography.weights.semibold
                            : theme.typography.weights.regular,
                          fontFamily: theme.typography.fontFamily,
                        }}
                      >
                        {category}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Search Field */}
            <View style={{ marginBottom: theme.spacing[4] }}>
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search evidence records..."
                placeholderTextColor={theme.colors.textSecondary}
                accessibilityLabel="Search evidence records"
                testID="scr004-search"
                autoCapitalize="none"
                autoCorrect={false}
                style={{
                  color: theme.colors.text,
                  borderColor: theme.colors.border,
                  borderWidth: 1,
                  borderRadius: theme.borderRadius.md,
                  padding: theme.spacing[3],
                  fontSize: theme.typography.sizes.sm,
                  fontFamily: theme.typography.fontFamily,
                  backgroundColor: theme.colors.surface,
                }}
              />
            </View>

            {/* Empty Filter Message */}
            {filteredItems.length === 0 && (
              <View
                style={{
                  padding: theme.spacing[5],
                  alignItems: 'center',
                }}
                accessibilityRole="text"
                testID="scr004-empty-filter"
              >
                <Text
                  style={{
                    color: theme.colors.textSecondary,
                    fontSize: theme.typography.sizes.sm,
                    fontFamily: theme.typography.fontFamily,
                    textAlign: 'center',
                  }}
                >
                  No evidence records match the current filter and search criteria.
                </Text>
              </View>
            )}

            {/* Evidence List Title */}
            {filteredItems.length > 0 && (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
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
                  Evidence Records
                </Text>
                <Text
                  style={{
                    color: theme.colors.textSecondary,
                    fontSize: theme.typography.sizes.xs,
                    fontFamily: theme.typography.fontFamily,
                  }}
                  testID="scr004-filtered-count"
                >
                  {filteredItems.length} record{filteredItems.length !== 1 ? 's' : ''}
                </Text>
              </View>
            )}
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
  evidenceCard: {
    borderWidth: 1,
  },
  detailPanel: {
    borderWidth: 1,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});

export default EvidenceManifestContainer;
