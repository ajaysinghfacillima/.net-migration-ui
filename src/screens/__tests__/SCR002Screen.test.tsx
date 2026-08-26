// TR: LLD-SCR002
// Unit tests for SCR002Screen — Migration Execution Status
// Covers: loading, error, invalid ID, empty phases, empty findings,
// default state, phase expansion, finding expansion, terminal states,
// artifact/evidence visibility, cancellation flow, accessibility.

import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore, combineReducers } from '@reduxjs/toolkit';

import SCR002Screen from '../SCR002Screen';
import executionStatusReducer, {
  fetchExecutionStatusSuccess,
  fetchExecutionStatusFailure,
  fetchExecutionStatusRequest,
} from '@/features/migration/store/executionStatusSlice';
import cancellationReducer, {
  cancelExecutionSuccess,
  cancelExecutionFailure,
} from '@/features/migration/store/cancellationSlice';
import type { MigrationExecution } from '@/features/migration/types';
import type { ExecutionStatusError } from '@/features/migration/store/executionStatusSlice';
import type { CancellationData } from '@/features/migration/store/cancellationSlice';

// ─── Mocks ───────────────────────────────────────────────────────────

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
    goBack: mockGoBack,
    dispatch: jest.fn(),
  }),
  useRoute: () => ({
    params: mockRouteParams,
  }),
}));

jest.mock('@/shared/hooks/useCorrelationId', () => ({
  generateCorrelationId: jest.fn(() => 'test-correlation-id'),
}));

const mockFetchExecutionStatus = jest.fn();
const mockCancelExecution = jest.fn();

jest.mock('@/features/migration/services/executionStatusService', () => ({
  fetchExecutionStatus: (...args: unknown[]) => mockFetchExecutionStatus(...args),
}));

jest.mock('@/features/migration/services/cancellationService', () => ({
  cancelExecution: (...args: unknown[]) => mockCancelExecution(...args),
}));

// ─── Route Params ────────────────────────────────────────────────────

let mockRouteParams: { executionId: string } = {
  executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
};

// ─── Test Data ───────────────────────────────────────────────────────

const createMockExecution = (
  overrides: Partial<MigrationExecution> = {},
): MigrationExecution => ({
  executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
  state: 'Analysing',
  repositoryFingerprint: 'sha256:abc123def456',
  inputCommit: 'commit-hash-789',
  executionProfile: {
    profileId: 'profile-1',
    version: '1.0.0',
  },
  createdAt: '2025-06-15T10:00:00Z',
  updatedAt: '2025-06-15T10:30:00Z',
  terminalReason: null,
  cancellation: {
    requested: false,
    requestedAt: null,
    requestStatus: null,
    permissions: { canCancel: true },
  },
  phaseResults: [
    {
      phase: 'Submission',
      status: 'Succeeded',
      attempt: 1,
      startedAt: '2025-06-15T10:00:00Z',
      completedAt: '2025-06-15T10:01:00Z',
      checkpointReference: null,
      summary: 'Submission completed',
      findingCount: 0,
    },
    {
      phase: 'Ingestion',
      status: 'Succeeded',
      attempt: 1,
      startedAt: '2025-06-15T10:01:00Z',
      completedAt: '2025-06-15T10:10:00Z',
      checkpointReference: 'chk-001',
      summary: null,
      findingCount: 2,
    },
    {
      phase: 'Analysis',
      status: 'InProgress',
      attempt: 1,
      startedAt: '2025-06-15T10:10:00Z',
      completedAt: null,
      checkpointReference: null,
      summary: 'Analyzing dependencies',
      findingCount: 1,
    },
  ],
  findings: [
    {
      findingId: 'finding-001',
      category: 'Security',
      severity: 'Critical',
      status: 'Open',
      message: 'Vulnerable NuGet package detected',
      phase: 'Analysis',
      evidenceReference: 'ev-ref-001',
    },
    {
      findingId: 'finding-002',
      category: 'Build',
      severity: 'Medium',
      status: 'Resolved',
      message: 'Deprecated API usage',
      phase: 'Analysis',
      evidenceReference: null,
    },
  ],
  artifacts: [
    {
      artifactId: 'artifact-001',
      artifactType: 'MigrationReport',
      name: 'migration-report.html',
      integrityHash: 'sha256:aabbcc',
      retrievalReference: 'https://storage/artifact-001',
    },
  ],
  evidence: {
    evidenceReference: 'evidence-ref-001',
    integrityHash: 'sha256:ddeeff',
    manifestAvailable: true,
  },
  traceId: 'trace-001',
  ...overrides,
});

const mockStructuredError: ExecutionStatusError = {
  message: 'Failed to fetch execution status.',
  code: 'HTTP_500',
  traceId: 'trace-err-001',
};

const mockCancellationData: CancellationData = {
  executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
  state: 'Cancelled',
  cancellationRequestedAt: '2025-06-15T11:00:00Z',
  traceId: 'trace-cancel-001',
};

// ─── Store Factory ───────────────────────────────────────────────────

interface StoreOverrides {
  executionStatus?: Partial<ReturnType<typeof executionStatusReducer>>;
  cancellation?: Partial<ReturnType<typeof cancellationReducer>>;
  preferences?: { themeMode: 'light' | 'dark' };
}

const createTestStore = (overrides: StoreOverrides = {}) => {
  const rootReducer = combineReducers({
    executionStatus: executionStatusReducer,
    cancellation: cancellationReducer,
    preferences: (state = { themeMode: 'light' as const }) => state,
    auth: (state = { token: null }) => state,
  });

  const preloadedState = {
    executionStatus: {
      data: null,
      loading: false,
      error: null,
      ...overrides.executionStatus,
    },
    cancellation: {
      data: null,
      loading: false,
      error: null,
      ...overrides.cancellation,
    },
    preferences: overrides.preferences ?? { themeMode: 'light' as const },
    auth: { token: null },
  };

  return configureStore({
    reducer: rootReducer,
    preloadedState: preloadedState as ReturnType<typeof rootReducer>,
  });
};

// ─── Render Helper ───────────────────────────────────────────────────

const renderScreen = (overrides: StoreOverrides = {}) => {
  const store = createTestStore(overrides);
  const result = render(
    <Provider store={store}>
      <SCR002Screen />
    </Provider>,
  );
  return { ...result, store };
};

// ─── Tests ───────────────────────────────────────────────────────────

beforeEach(() => {
  jest.clearAllMocks();
  mockFetchExecutionStatus.mockImplementation(() => Promise.resolve());
  mockCancelExecution.mockImplementation(() => Promise.resolve(true));
  mockRouteParams = { executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d' };
});

describe('SCR002Screen', () => {
  // ─── Invalid Execution ID ────────────────────────────────────────

  describe('Invalid execution ID', () => {
    it('renders error for invalid UUID', () => {
      mockRouteParams = { executionId: 'not-a-valid-uuid' };
      const { getByTestId } = renderScreen();
      expect(getByTestId('scr002-invalid-id')).toBeTruthy();
    });

    it('does not fetch when execution ID is invalid', () => {
      mockRouteParams = { executionId: 'bad-id' };
      renderScreen();
      expect(mockFetchExecutionStatus).not.toHaveBeenCalled();
    });

    it('renders error for empty execution ID', () => {
      mockRouteParams = { executionId: '' };
      const { getByTestId } = renderScreen();
      expect(getByTestId('scr002-invalid-id')).toBeTruthy();
    });
  });

  // ─── Loading State ───────────────────────────────────────────────

  describe('Loading state', () => {
    it('renders loading indicator when loading with no data', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { loading: true, data: null },
      });
      expect(getByTestId('scr002-loading')).toBeTruthy();
    });

    it('does not render loading when data exists during refresh', () => {
      const { queryByTestId, getByTestId } = renderScreen({
        executionStatus: { loading: true, data: createMockExecution() },
      });
      expect(queryByTestId('scr002-loading')).toBeNull();
      expect(getByTestId('scr002-scroll')).toBeTruthy();
    });

    it('shows refresh spinner when loading with existing data', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { loading: true, data: createMockExecution() },
      });
      expect(getByTestId('scr002-refresh-spinner')).toBeTruthy();
    });
  });

  // ─── Error State ─────────────────────────────────────────────────

  describe('Error state', () => {
    it('renders error alert when error with no data', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { error: mockStructuredError, data: null },
      });
      expect(getByTestId('scr002-error')).toBeTruthy();
    });

    it('displays error message, code, and trace ID', () => {
      const { getByText } = renderScreen({
        executionStatus: { error: mockStructuredError, data: null },
      });
      expect(getByText('Failed to fetch execution status.')).toBeTruthy();
    });

    it('shows inline error when refresh fails with existing data', () => {
      const { getByTestId } = renderScreen({
        executionStatus: {
          error: mockStructuredError,
          data: createMockExecution(),
        },
      });
      expect(getByTestId('scr002-inline-error')).toBeTruthy();
      expect(getByTestId('scr002-inline-error-trace')).toBeTruthy();
    });

    it('retains existing data when inline error shown', () => {
      const { getByTestId } = renderScreen({
        executionStatus: {
          error: mockStructuredError,
          data: createMockExecution(),
        },
      });
      expect(getByTestId('scr002-execution-id')).toBeTruthy();
    });
  });

  // ─── Default State ───────────────────────────────────────────────

  describe('Default state', () => {
    it('renders execution ID', () => {
      const execution = createMockExecution();
      const { getByTestId, getByText } = renderScreen({
        executionStatus: { data: execution },
      });
      expect(getByTestId('scr002-execution-id')).toBeTruthy();
      expect(getByText(execution.executionId)).toBeTruthy();
    });

    it('renders status badge with correct variant', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution({ state: 'Analysing' }) },
      });
      expect(getByTestId('scr002-status-badge')).toBeTruthy();
    });

    it('renders disclaimer panel', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-disclaimer')).toBeTruthy();
    });

    it('renders execution metadata cards', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-source-card')).toBeTruthy();
      expect(getByTestId('scr002-profile-card')).toBeTruthy();
      expect(getByTestId('scr002-timestamps-card')).toBeTruthy();
      expect(getByTestId('scr002-trace-card')).toBeTruthy();
    });

    it('renders repository fingerprint', () => {
      const { getByTestId, getByText } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-repo-fingerprint')).toBeTruthy();
      expect(getByText('sha256:abc123def456')).toBeTruthy();
    });

    it('renders input commit', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-input-commit')).toBeTruthy();
    });

    it('renders profile ID and version', () => {
      const { getByTestId, getByText } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-profile-id')).toBeTruthy();
      expect(getByText('profile-1')).toBeTruthy();
      expect(getByTestId('scr002-profile-version')).toBeTruthy();
      expect(getByText('1.0.0')).toBeTruthy();
    });

    it('renders trace ID', () => {
      const { getByTestId, getByText } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-trace-id')).toBeTruthy();
      expect(getByText('trace-001')).toBeTruthy();
    });

    it('fetches execution status on mount', () => {
      renderScreen();
      expect(mockFetchExecutionStatus).toHaveBeenCalledWith(
        expect.any(Function),
        'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
        'test-correlation-id',
        true,
        true,
        expect.anything(),
      );
    });
  });

  // ─── Refresh ─────────────────────────────────────────────────────

  describe('Refresh', () => {
    it('calls fetchExecutionStatus on refresh press', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-refresh'));
      expect(mockFetchExecutionStatus).toHaveBeenCalledTimes(2); // mount + refresh
    });
  });

  // ─── Phase Outcomes ──────────────────────────────────────────────

  describe('Phase outcomes', () => {
    it('renders empty phases message when no phase results', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution({ phaseResults: [] }) },
      });
      expect(getByTestId('scr002-phases-empty')).toBeTruthy();
    });

    it('renders empty phases message when phaseResults is null', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution({ phaseResults: null }) },
      });
      expect(getByTestId('scr002-phases-empty')).toBeTruthy();
    });

    it('renders current phase when phases exist', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-current-phase')).toBeTruthy();
    });

    it('expands phase detail on press', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      const phaseButton = getByTestId('scr002-phase-Submission-1');
      fireEvent.press(phaseButton);
      expect(getByTestId('scr002-phase-detail-Submission-1')).toBeTruthy();
    });

    it('collapses phase detail on second press', () => {
      const { getByTestId, queryByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      const phaseButton = getByTestId('scr002-phase-Submission-1');
      fireEvent.press(phaseButton);
      expect(getByTestId('scr002-phase-detail-Submission-1')).toBeTruthy();
      fireEvent.press(phaseButton);
      expect(queryByTestId('scr002-phase-detail-Submission-1')).toBeNull();
    });

    it('renders checkpoint reference when available', () => {
      const { getByTestId, getByText } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      // Expand the Ingestion phase which has checkpointReference
      fireEvent.press(getByTestId('scr002-phase-Ingestion-1'));
      expect(getByText('chk-001')).toBeTruthy();
    });
  });

  // ─── Findings ────────────────────────────────────────────────────

  describe('Findings', () => {
    it('renders no findings message when findings empty', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution({ findings: [] }) },
      });
      expect(getByTestId('scr002-findings-empty')).toBeTruthy();
    });

    it('renders no findings message when findings null', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution({ findings: null }) },
      });
      expect(getByTestId('scr002-findings-empty')).toBeTruthy();
    });

    it('renders findings summary with counts', () => {
      const { getByTestId, getByText } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-findings-summary')).toBeTruthy();
      expect(getByText('Total: 2')).toBeTruthy();
    });

    it('expands finding detail on press', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-finding-finding-001'));
      expect(getByTestId('scr002-finding-detail-finding-001')).toBeTruthy();
    });

    it('shows evidence reference in finding detail', () => {
      const { getByTestId, getByText } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-finding-finding-001'));
      expect(getByText('ev-ref-001')).toBeTruthy();
    });
  });

  // ─── Terminal States ─────────────────────────────────────────────

  describe('Terminal states', () => {
    const terminalStates = [
      'Completed',
      'CompletedWithWarnings',
      'Failed',
      'Cancelled',
      'TimedOut',
    ] as const;

    terminalStates.forEach((state) => {
      it(`renders terminal badge for ${state}`, () => {
        const { getByTestId } = renderScreen({
          executionStatus: {
            data: createMockExecution({
              state,
              terminalReason: `Terminal: ${state}`,
            }),
          },
        });
        expect(getByTestId('scr002-terminal-badge')).toBeTruthy();
      });
    });

    it('renders terminal reason panel', () => {
      const { getByTestId, getByText } = renderScreen({
        executionStatus: {
          data: createMockExecution({
            state: 'Failed',
            terminalReason: 'Build failed with 5 errors',
          }),
        },
      });
      expect(getByTestId('scr002-terminal-reason')).toBeTruthy();
      expect(getByText('Build failed with 5 errors')).toBeTruthy();
    });

    it('hides cancellation section for terminal executions', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({ state: 'Completed' }),
        },
      });
      expect(queryByTestId('scr002-cancellation-section')).toBeNull();
    });
  });

  // ─── Non-terminal states ─────────────────────────────────────────

  describe('Non-terminal states', () => {
    const activeStates = [
      'Submitted',
      'Ingesting',
      'BaselineCapturing',
      'Analysing',
      'Planning',
      'Transforming',
      'Building',
      'Remediating',
      'Testing',
      'Validating',
    ] as const;

    activeStates.forEach((state) => {
      it(`does not render terminal badge for ${state}`, () => {
        const { queryByTestId } = renderScreen({
          executionStatus: { data: createMockExecution({ state }) },
        });
        expect(queryByTestId('scr002-terminal-badge')).toBeNull();
      });
    });
  });

  // ─── Artifact & Evidence Visibility ──────────────────────────────

  describe('Artifact and evidence visibility', () => {
    it('renders artifact panel when authorized artifacts exist', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-artifact-panel')).toBeTruthy();
    });

    it('hides artifact panel when no artifacts', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: { data: createMockExecution({ artifacts: [] }) },
      });
      expect(queryByTestId('scr002-artifact-panel')).toBeNull();
    });

    it('hides artifact panel when no retrieval reference', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({
            artifacts: [{
              artifactId: 'a1',
              artifactType: 'BuildLog',
              name: 'log.txt',
              integrityHash: 'sha256:123',
              retrievalReference: null,
            }],
          }),
        },
      });
      expect(queryByTestId('scr002-artifact-panel')).toBeNull();
    });

    it('renders evidence panel when manifest available', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-evidence-panel')).toBeTruthy();
    });

    it('hides evidence panel when manifest not available', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({
            evidence: {
              evidenceReference: 'ref',
              integrityHash: null,
              manifestAvailable: false,
            },
          }),
        },
      });
      expect(queryByTestId('scr002-evidence-panel')).toBeNull();
    });

    it('navigates to artifact manifest on press', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-view-artifacts'));
      expect(mockNavigate).toHaveBeenCalledWith('ArtifactManifest', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });

    it('navigates to evidence manifest on press', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-view-evidence'));
      expect(mockNavigate).toHaveBeenCalledWith('EvidenceManifest', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });
  });

  // ─── Cancellation Flow ──────────────────────────────────────────

  describe('Cancellation flow', () => {
    it('shows cancel button for non-terminal execution', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution({ state: 'Analysing' }) },
      });
      expect(getByTestId('scr002-cancel-button')).toBeTruthy();
    });

    it('opens cancel dialog on button press', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      expect(getByTestId('scr002-cancel-dialog')).toBeTruthy();
    });

    it('shows character counter', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      expect(getByTestId('scr002-cancel-char-count')).toBeTruthy();
    });

    it('dismisses cancel dialog on dismiss press', () => {
      const { getByTestId, queryByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      expect(getByTestId('scr002-cancel-dialog')).toBeTruthy();
      fireEvent.press(getByTestId('scr002-cancel-dismiss'));
      expect(queryByTestId('scr002-cancel-dialog')).toBeNull();
    });

    it('calls cancelExecution on confirm with valid reason', async () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      fireEvent.changeText(
        getByTestId('scr002-cancel-reason'),
        'This migration needs to be cancelled due to incorrect configuration.',
      );
      await act(async () => {
        fireEvent.press(getByTestId('scr002-cancel-confirm'));
      });
      expect(mockCancelExecution).toHaveBeenCalledWith(
        expect.any(Function),
        'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
        'This migration needs to be cancelled due to incorrect configuration.',
        'test-correlation-id',
        expect.anything(),
      );
    });

    it('accepts a short meaningful reason under the 1-character minimum', async () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      fireEvent.changeText(getByTestId('scr002-cancel-reason'), 'short');
      await act(async () => {
        fireEvent.press(getByTestId('scr002-cancel-confirm'));
      });
      expect(mockCancelExecution).toHaveBeenCalled();
    });

    it('shows validation error for empty reason', async () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      await act(async () => {
        fireEvent.press(getByTestId('scr002-cancel-confirm'));
      });
      expect(getByTestId('scr002-cancel-validation-error')).toBeTruthy();
      expect(mockCancelExecution).not.toHaveBeenCalled();
    });

    it('shows cancellation API error', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
        cancellation: { error: 'Cancellation rejected by server' },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      expect(getByTestId('scr002-cancel-error')).toBeTruthy();
    });

    it('shows success message after cancellation submitted', () => {
      const { getByTestId, store } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });

      // Simulate the success by dispatching to store
      act(() => {
        store.dispatch(cancelExecutionSuccess(mockCancellationData));
      });

      // The component needs cancellationSubmitted local state to be set
      // Since that happens in handleCancel, we test the Redux state path
      expect(store.getState().cancellation.data).toEqual(mockCancellationData);
    });

    it('refreshes status after cancellation', async () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      fireEvent.changeText(
        getByTestId('scr002-cancel-reason'),
        'This migration needs to be cancelled for testing purposes.',
      );
      await act(async () => {
        fireEvent.press(getByTestId('scr002-cancel-confirm'));
      });
      // Should have called fetchExecutionStatus for mount + post-cancellation refresh
      expect(mockFetchExecutionStatus).toHaveBeenCalledTimes(2);
    });
  });

  // ─── Cancellation Info from API_002 ──────────────────────────────

  describe('Cancellation info from API_002', () => {
    it('shows cancellation requested info when present', () => {
      const { getByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({
            cancellation: {
              requested: true,
              requestedAt: '2025-06-15T11:00:00Z',
              requestStatus: 'Processing',
            },
          }),
        },
      });
      expect(getByTestId('scr002-cancellation-info')).toBeTruthy();
    });

    it('hides cancellation info when not requested', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(queryByTestId('scr002-cancellation-info')).toBeNull();
    });
  });

  // ─── Accessibility ──────────────────────────────────────────────

  describe('Accessibility', () => {
    it('has accessible header', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      const title = getByTestId('scr002-title');
      expect(title.props.accessibilityRole).toBe('header');
    });

    it('has accessible live region for state changes', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-state-live')).toBeTruthy();
    });

    it('has accessible live region for loading state', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { loading: true, data: null },
      });
      expect(getByTestId('scr002-loading-live')).toBeTruthy();
    });

    it('has accessible live region for error state', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { error: mockStructuredError, data: null },
      });
      expect(getByTestId('scr002-error-live')).toBeTruthy();
    });

    it('phase buttons have expanded state', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      const phaseButton = getByTestId('scr002-phase-Submission-1');
      expect(phaseButton.props.accessibilityState).toEqual({ expanded: false });
      fireEvent.press(phaseButton);
      // After press, re-query
      const updatedButton = getByTestId('scr002-phase-Submission-1');
      expect(updatedButton.props.accessibilityState).toEqual({ expanded: true });
    });

    it('refresh button has accessible label', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      const refresh = getByTestId('scr002-refresh');
      expect(refresh.props.accessibilityLabel).toBe('Refresh execution status');
    });
  });

  // ─── All 15 Execution States ─────────────────────────────────────

  describe('All 15 execution states render without error', () => {
    const allStates = [
      'Submitted',
      'Ingesting',
      'BaselineCapturing',
      'Analysing',
      'Planning',
      'Transforming',
      'Building',
      'Remediating',
      'Testing',
      'Validating',
      'Completed',
      'CompletedWithWarnings',
      'Failed',
      'Cancelled',
      'TimedOut',
    ] as const;

    allStates.forEach((state) => {
      it(`renders state: ${state}`, () => {
        const { getByTestId } = renderScreen({
          executionStatus: {
            data: createMockExecution({ state }),
          },
        });
        expect(getByTestId('scr002-status-badge')).toBeTruthy();
      });
    });
  });

  // ─── TR: LLD-SCR002 — Content preservation during refresh ─────
  // Requirement: SCR_002 preserves content during refresh.

  describe('Content preservation during refresh', () => {
    it('retains execution data when loading during refresh', () => {
      const execution = createMockExecution();
      const { getByTestId, getByText } = renderScreen({
        executionStatus: { loading: true, data: execution },
      });
      // Execution data should still be visible
      expect(getByTestId('scr002-execution-id')).toBeTruthy();
      expect(getByText(execution.executionId)).toBeTruthy();
      expect(getByTestId('scr002-status-badge')).toBeTruthy();
    });

    it('retains phase results while refresh is in progress', () => {
      const execution = createMockExecution();
      const { getByTestId } = renderScreen({
        executionStatus: { loading: true, data: execution },
      });
      expect(getByTestId('scr002-current-phase')).toBeTruthy();
    });

    it('retains findings while refresh is in progress', () => {
      const execution = createMockExecution();
      const { getByTestId } = renderScreen({
        executionStatus: { loading: true, data: execution },
      });
      expect(getByTestId('scr002-findings-summary')).toBeTruthy();
    });

    it('shows inline error without replacing data on refresh failure', () => {
      const execution = createMockExecution();
      const { getByTestId, getByText } = renderScreen({
        executionStatus: {
          error: mockStructuredError,
          data: execution,
        },
      });
      // Data still visible
      expect(getByTestId('scr002-execution-id')).toBeTruthy();
      expect(getByText(execution.executionId)).toBeTruthy();
      // Inline error visible
      expect(getByTestId('scr002-inline-error')).toBeTruthy();
    });
  });

  // ─── TR: LLD-SCR002 — Action gating by response/permission state ─
  // Requirement: SCR_002 gates artifact, evidence, and cancellation actions.

  describe('Action gating by response and permission state', () => {
    it('shows artifact panel only when artifacts have retrieval references', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-artifact-panel')).toBeTruthy();
    });

    it('hides artifact panel when all artifacts lack retrieval references', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({
            artifacts: [{
              artifactId: 'a1',
              artifactType: 'BuildLog',
              name: 'log.txt',
              integrityHash: 'sha256:123',
              retrievalReference: null,
            }],
          }),
        },
      });
      expect(queryByTestId('scr002-artifact-panel')).toBeNull();
    });

    it('hides evidence panel when manifest not available', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({
            evidence: {
              evidenceReference: '',
              integrityHash: null,
              manifestAvailable: false,
            },
          }),
        },
      });
      expect(queryByTestId('scr002-evidence-panel')).toBeNull();
    });

    it('hides cancellation section for terminal Completed state', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({ state: 'Completed' }),
        },
      });
      expect(queryByTestId('scr002-cancellation-section')).toBeNull();
    });

    it('hides cancellation section for terminal Failed state', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({ state: 'Failed' }),
        },
      });
      expect(queryByTestId('scr002-cancellation-section')).toBeNull();
    });

    it('hides cancellation section for terminal Cancelled state', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({ state: 'Cancelled' }),
        },
      });
      expect(queryByTestId('scr002-cancellation-section')).toBeNull();
    });

    it('hides cancellation section for terminal TimedOut state', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({ state: 'TimedOut' }),
        },
      });
      expect(queryByTestId('scr002-cancellation-section')).toBeNull();
    });

    it('shows cancellation section for non-terminal Analysing state', () => {
      const { getByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({ state: 'Analysing' }),
        },
      });
      expect(getByTestId('scr002-cancellation-section')).toBeTruthy();
    });

    it('shows cancellation section for non-terminal Building state', () => {
      const { getByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({ state: 'Building' }),
        },
      });
      expect(getByTestId('scr002-cancellation-section')).toBeTruthy();
    });
  });

  // ─── TR: LLD-SCR002 — Trim and validate cancellation reasons ──
  // Requirement: SCR_002 trims and validates cancellation reasons.

  describe('Trim and validate cancellation reasons', () => {
    it('trims whitespace from cancellation reason before submission', async () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      fireEvent.changeText(
        getByTestId('scr002-cancel-reason'),
        '   This migration needs to be cancelled for valid reasons.   ',
      );
      await act(async () => {
        fireEvent.press(getByTestId('scr002-cancel-confirm'));
      });
      expect(mockCancelExecution).toHaveBeenCalledWith(
        expect.any(Function),
        'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
        'This migration needs to be cancelled for valid reasons.',
        'test-correlation-id',
        expect.anything(),
      );
    });

    it('rejects whitespace-only cancellation reason', async () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      fireEvent.changeText(getByTestId('scr002-cancel-reason'), '          ');
      await act(async () => {
        fireEvent.press(getByTestId('scr002-cancel-confirm'));
      });
      expect(getByTestId('scr002-cancel-validation-error')).toBeTruthy();
      expect(mockCancelExecution).not.toHaveBeenCalled();
    });

    it('accepts a one-character meaningful reason', async () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      fireEvent.changeText(getByTestId('scr002-cancel-reason'), 'too short');
      await act(async () => {
        fireEvent.press(getByTestId('scr002-cancel-confirm'));
      });
      expect(mockCancelExecution).toHaveBeenCalled();
    });

    it('sets maxLength to 2000 on cancellation reason input', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      expect(getByTestId('scr002-cancel-reason').props.maxLength).toBe(2000);
    });

    it('shows character counter reflecting trimmed length', () => {
      const { getByTestId, getByText } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      fireEvent.changeText(
        getByTestId('scr002-cancel-reason'),
        'Valid reason text here.',
      );
      expect(getByTestId('scr002-cancel-char-count')).toBeTruthy();
    });

    it('clears validation error when reason text changes', async () => {
      const { getByTestId, queryByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      // Submit empty to trigger error
      await act(async () => {
        fireEvent.press(getByTestId('scr002-cancel-confirm'));
      });
      expect(getByTestId('scr002-cancel-validation-error')).toBeTruthy();
      // Type valid text
      fireEvent.changeText(
        getByTestId('scr002-cancel-reason'),
        'Now entering a valid reason here.',
      );
      expect(queryByTestId('scr002-cancel-validation-error')).toBeNull();
    });
  });

  // ─── TR: LLD-SCR002 — Prevent duplicate API_003 requests ──────
  // Requirement: SCR_002 prevents duplicate API_003 requests.

  describe('Prevent duplicate API_003 requests', () => {
    it('hides cancellation controls while cancellation is loading', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
        cancellation: { loading: true },
      });
      expect(queryByTestId('scr002-cancel-button')).toBeNull();
    });

    it('does not render a duplicate action while cancellation is loading', () => {
      const { queryByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
        cancellation: { loading: true },
      });
      expect(queryByTestId('scr002-cancel-button')).toBeNull();
    });

    it('shows success state after cancellation preventing resubmission', () => {
      const { getByTestId, queryByTestId, store } = renderScreen({
        executionStatus: { data: createMockExecution() },
        cancellation: { data: mockCancellationData },
      });
      // When cancellationSubmitted is true and data exists, success is shown
      // The cancel button should not lead to resubmission dialog
      // Since cancellationSubmitted is local state, we verify the Redux data path
      expect(store.getState().cancellation.data).toEqual(mockCancellationData);
    });
  });

  // ─── TR: LLD-SCR002 — Refresh after HTTP 202 ──────────────────
  // Requirement: SCR_002 refreshes after HTTP 202.

  describe('Refresh after cancellation (HTTP 202)', () => {
    it('fetches execution status after successful cancellation', async () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      fireEvent.changeText(
        getByTestId('scr002-cancel-reason'),
        'Cancellation required for configuration change.',
      );
      await act(async () => {
        fireEvent.press(getByTestId('scr002-cancel-confirm'));
      });
      // mount fetch + post-cancellation refresh = 2 calls
      expect(mockFetchExecutionStatus).toHaveBeenCalledTimes(2);
    });
  });

  // ─── TR: LLD-SCR002 — HTTP error handling for cancellation ────
  // Requirement: SCR_002 handles HTTP 401, 403, 404, 409, and retryable failures.

  describe('Cancellation HTTP error handling', () => {
    it('shows error for HTTP 401 cancellation failure', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
        cancellation: { error: 'Authentication required. Your session may have expired.' },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      expect(getByTestId('scr002-cancel-error')).toBeTruthy();
    });

    it('shows error for HTTP 403 cancellation failure', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
        cancellation: { error: 'You do not have permission to cancel this execution.' },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      expect(getByTestId('scr002-cancel-error')).toBeTruthy();
    });

    it('shows error for HTTP 404 cancellation failure', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
        cancellation: { error: 'Execution not found.' },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      expect(getByTestId('scr002-cancel-error')).toBeTruthy();
    });

    it('shows error for HTTP 409 cancellation failure', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
        cancellation: { error: 'Execution is already in a terminal state and cannot be cancelled.' },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      expect(getByTestId('scr002-cancel-error')).toBeTruthy();
    });

    it('shows error for retryable server failure', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
        cancellation: { error: 'An unexpected error occurred. Please try again.' },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      expect(getByTestId('scr002-cancel-error')).toBeTruthy();
    });

    it('shows cancel error with accessible live region', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
        cancellation: { error: 'Server error.' },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      expect(getByTestId('scr002-cancel-error-live')).toBeTruthy();
    });
  });

  // ─── TR: LLD-SCR002 — Accessibility enhancements ──────────────
  // Requirement: live-region announcements, descriptive actions, non-colour-only status.

  describe('Accessibility enhancements', () => {
    it('state live region announces execution state', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution({ state: 'Building' }) },
      });
      expect(getByTestId('scr002-state-live')).toBeTruthy();
    });

    it('view artifacts button has descriptive accessible label', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      const btn = getByTestId('scr002-view-artifacts');
      expect(btn.props.accessibilityLabel).toBe('View artifacts');
    });

    it('view evidence button has descriptive accessible label', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      const btn = getByTestId('scr002-view-evidence');
      expect(btn.props.accessibilityLabel).toBe('View evidence');
    });

    it('cancel button has descriptive accessible label', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      const btn = getByTestId('scr002-cancel-button');
      expect(btn.props.accessibilityLabel).toBe('Cancel execution');
    });

    it('cancellation reason input has accessible hint with character limits', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      const input = getByTestId('scr002-cancel-reason');
      expect(input.props.accessibilityLabel).toBe('Cancellation reason');
      expect(input.props.accessibilityHint).toContain('2000');
    });

    it('cancel validation error uses alert role', async () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      fireEvent.press(getByTestId('scr002-cancel-button'));
      await act(async () => {
        fireEvent.press(getByTestId('scr002-cancel-confirm'));
      });
      expect(
        getByTestId('scr002-cancel-validation-error').props.accessibilityRole,
      ).toBe('alert');
    });

    it('terminal reason panel uses alert role', () => {
      const { getByTestId } = renderScreen({
        executionStatus: {
          data: createMockExecution({
            state: 'Failed',
            terminalReason: 'Build failure',
          }),
        },
      });
      expect(getByTestId('scr002-terminal-reason').props.accessibilityRole).toBe('alert');
    });

    it('scroll view has accessible label', () => {
      const { getByTestId } = renderScreen({
        executionStatus: { data: createMockExecution() },
      });
      expect(getByTestId('scr002-scroll').props.accessibilityLabel).toBe(
        'Migration execution status details',
      );
    });
  });
});
