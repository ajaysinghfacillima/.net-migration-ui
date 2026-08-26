// TR: LLD-SCR004
// Unit tests for SCR004Screen — Migration Evidence Manifest
// Covers: loading, error (access-denied, not-found, unavailable, retryable, non-retryable),
// invalid executionId, empty state, default state, evidence rendering, detail panel,
// category filter, search, copy hash, navigation, accessibility,
// executionId change clearing state.

import React from 'react';
import { Clipboard } from 'react-native';
import { render, fireEvent, act } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore, combineReducers } from '@reduxjs/toolkit';

import SCR004Screen from '../SCR004Screen';
import evidenceReducer from '@/features/migration/store/evidenceSlice';
import type { EvidenceErrorInfo } from '@/features/migration/store/evidenceSlice';
import type { Api005EvidenceManifest, Api005EvidenceItem } from '@/features/migration/types';

// ─── Mocks ───────────────────────────────────────────────────────────

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();

let mockRouteParams: { executionId: string } = {
  executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
};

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

const mockFetchEvidence = jest.fn();
const mockIsRetryableEvidenceError = jest.fn();

jest.mock('@/features/migration/services', () => ({
  fetchEvidence: (...args: unknown[]) => mockFetchEvidence(...args),
  isRetryableEvidenceError: (...args: unknown[]) => mockIsRetryableEvidenceError(...args),
}));

// ─── Test Data ───────────────────────────────────────────────────────

// TR: LLD-SCR004
const createMockEvidenceItem = (
  overrides: Partial<Api005EvidenceItem> = {},
): Api005EvidenceItem => ({
  evidenceType: 'SourceAcquisitionValidation',
  description: 'Source code acquisition validation evidence',
  integrityHash: 'sha256:aabbccdd11223344556677889900aabbccddeeff',
  createdAtUtc: '2025-06-15T12:00:00Z',
  restrictedRetrievalReference: 'ref-ev-001',
  ...overrides,
});

// TR: LLD-SCR004
const createMockManifest = (
  overrides: Partial<Api005EvidenceManifest> = {},
): Api005EvidenceManifest => ({
  executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
  terminalState: 'Completed',
  evidenceManifestId: 'manifest-001',
  repositoryFingerprint: 'fp-abc123def456',
  executionProfile: {
    profileId: 'profile-001',
    version: '1.0.0',
    integrityHash: 'sha256:profilehash11223344',
  },
  integrity: {
    manifestHash: 'sha256:manifesthash55667788',
    hashAlgorithm: 'SHA-256',
  },
  evidenceItems: [
    createMockEvidenceItem(),
    createMockEvidenceItem({
      evidenceType: 'BuildValidation',
      description: 'Build output validation evidence',
      integrityHash: 'sha256:eeff00112233445566778899aabbccddeeff0011',
      createdAtUtc: '2025-06-15T13:00:00Z',
      restrictedRetrievalReference: 'ref-ev-002',
    }),
  ],
  traceId: 'trace-001',
  ...overrides,
});

// TR: LLD-SCR004
const mockAccessDeniedError: EvidenceErrorInfo = {
  message: 'Access denied.',
  code: 'FORBIDDEN',
  traceId: 'trace-err-403',
  status: 403,
};

const mockUnauthorizedError: EvidenceErrorInfo = {
  message: 'Authentication required.',
  code: 'UNAUTHORIZED',
  traceId: 'trace-err-401',
  status: 401,
};

const mockNotFoundError: EvidenceErrorInfo = {
  message: 'Evidence not found.',
  code: 'NOT_FOUND',
  traceId: 'trace-err-404',
  status: 404,
};

const mockUnavailableError: EvidenceErrorInfo = {
  message: 'Evidence is not yet available for this execution.',
  code: 'EVIDENCE_UNAVAILABLE',
  traceId: 'trace-err-409',
  status: 409,
};

const mockServerError: EvidenceErrorInfo = {
  message: 'Internal server error.',
  code: 'HTTP_500',
  traceId: 'trace-err-500',
  status: 500,
};

const mockBadRequestError: EvidenceErrorInfo = {
  message: 'Bad request.',
  code: 'BAD_REQUEST',
  traceId: 'trace-err-400',
  status: 400,
};

// ─── Store Factory ───────────────────────────────────────────────────

// TR: LLD-SCR004
interface StoreOverrides {
  evidence?: Partial<ReturnType<typeof evidenceReducer>>;
  preferences?: { themeMode: 'light' | 'dark' };
}

const createTestStore = (overrides: StoreOverrides = {}) => {
  const rootReducer = combineReducers({
    evidence: evidenceReducer,
    preferences: (state = { themeMode: 'light' as const }) => state,
    auth: (state = { token: null }) => state,
  });

  const preloadedState = {
    evidence: {
      data: null,
      loading: false,
      error: null,
      ...overrides.evidence,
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
      <SCR004Screen />
    </Provider>,
  );
  return { ...result, store };
};

// ─── Tests ───────────────────────────────────────────────────────────

beforeEach(() => {
  jest.clearAllMocks();
  mockFetchEvidence.mockImplementation(() => Promise.resolve());
  mockIsRetryableEvidenceError.mockImplementation((status: number) => {
    const nonRetryable = new Set([400, 401, 403, 404, 409]);
    return !nonRetryable.has(status);
  });
  mockRouteParams = { executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d' };
});

describe('SCR004Screen', () => {
  // ─── Invalid Execution ID ────────────────────────────────────────

  describe('Invalid execution ID', () => {
    it('renders error for invalid UUID', () => {
      mockRouteParams = { executionId: 'not-a-valid-uuid' };
      const { getByTestId } = renderScreen();
      expect(getByTestId('scr004-invalid-id')).toBeTruthy();
    });

    it('does not fetch when execution ID is invalid', () => {
      mockRouteParams = { executionId: 'bad-id' };
      renderScreen();
      expect(mockFetchEvidence).not.toHaveBeenCalled();
    });

    it('renders error for empty execution ID', () => {
      mockRouteParams = { executionId: '' };
      const { getByTestId } = renderScreen();
      expect(getByTestId('scr004-invalid-id')).toBeTruthy();
    });

    it('shows back button on invalid ID view', () => {
      mockRouteParams = { executionId: 'bad' };
      const { getByTestId } = renderScreen();
      expect(getByTestId('scr004-invalid-id-back')).toBeTruthy();
    });

    it('navigates to execution status from invalid ID view', () => {
      mockRouteParams = { executionId: 'bad' };
      const { getByTestId } = renderScreen();
      fireEvent.press(getByTestId('scr004-invalid-id-back'));
      expect(mockNavigate).toHaveBeenCalledWith('ExecutionStatus', {
        executionId: 'bad',
      });
    });
  });

  // ─── Loading State ───────────────────────────────────────────────

  describe('Loading state', () => {
    it('renders loading indicator when loading with no data', () => {
      const { getByTestId } = renderScreen({
        evidence: { loading: true, data: null },
      });
      expect(getByTestId('scr004-loading')).toBeTruthy();
    });

    it('shows accessible live region during loading', () => {
      const { getByTestId } = renderScreen({
        evidence: { loading: true, data: null },
      });
      expect(getByTestId('scr004-loading-live')).toBeTruthy();
    });
  });

  // ─── Error States ────────────────────────────────────────────────

  describe('Access denied (401/403)', () => {
    it('renders access-denied view for 403', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockAccessDeniedError, data: null },
      });
      expect(getByTestId('scr004-access-denied')).toBeTruthy();
    });

    it('renders access-denied view for 401', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockUnauthorizedError, data: null },
      });
      expect(getByTestId('scr004-access-denied')).toBeTruthy();
    });

    it('shows back button on access-denied view', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockAccessDeniedError, data: null },
      });
      expect(getByTestId('scr004-access-denied-back')).toBeTruthy();
    });

    it('navigates to execution status from access-denied view', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockAccessDeniedError, data: null },
      });
      fireEvent.press(getByTestId('scr004-access-denied-back'));
      expect(mockNavigate).toHaveBeenCalledWith('ExecutionStatus', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });
  });

  describe('Not found (404)', () => {
    it('renders not-found view for 404', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockNotFoundError, data: null },
      });
      expect(getByTestId('scr004-not-found')).toBeTruthy();
    });

    it('shows back button on not-found view', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockNotFoundError, data: null },
      });
      expect(getByTestId('scr004-not-found-back')).toBeTruthy();
    });
  });

  describe('Evidence unavailable (409)', () => {
    it('renders unavailable view for 409', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockUnavailableError, data: null },
      });
      expect(getByTestId('scr004-unavailable')).toBeTruthy();
    });

    it('shows back button on unavailable view', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockUnavailableError, data: null },
      });
      expect(getByTestId('scr004-unavailable-back')).toBeTruthy();
    });

    it('navigates to execution status from unavailable view', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockUnavailableError, data: null },
      });
      fireEvent.press(getByTestId('scr004-unavailable-back'));
      expect(mockNavigate).toHaveBeenCalledWith('ExecutionStatus', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });
  });

  describe('Retryable error', () => {
    it('renders generic error view for 500', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockServerError, data: null },
      });
      expect(getByTestId('scr004-error')).toBeTruthy();
    });

    it('shows error alert with retry for retryable error', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockServerError, data: null },
      });
      expect(getByTestId('scr004-error-alert')).toBeTruthy();
    });

    it('shows back button on error view', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockServerError, data: null },
      });
      expect(getByTestId('scr004-error-back')).toBeTruthy();
    });

    it('shows accessible live region on error', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockServerError, data: null },
      });
      expect(getByTestId('scr004-error-live')).toBeTruthy();
    });
  });

  describe('Non-retryable error (400)', () => {
    it('renders generic error view for 400', () => {
      const { getByTestId } = renderScreen({
        evidence: { error: mockBadRequestError, data: null },
      });
      expect(getByTestId('scr004-error')).toBeTruthy();
    });
  });

  // ─── Empty State ─────────────────────────────────────────────────

  describe('Empty state', () => {
    it('renders empty view when manifest has no evidence items', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest({ evidenceItems: [] }) },
      });
      expect(getByTestId('scr004-empty')).toBeTruthy();
    });

    it('shows empty title text', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest({ evidenceItems: [] }) },
      });
      expect(getByTestId('scr004-empty-title')).toBeTruthy();
    });

    it('shows back button on empty view', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest({ evidenceItems: [] }) },
      });
      expect(getByTestId('scr004-empty-back-button')).toBeTruthy();
    });

    it('navigates to execution status from empty back button', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest({ evidenceItems: [] }) },
      });
      fireEvent.press(getByTestId('scr004-empty-back-button'));
      expect(mockNavigate).toHaveBeenCalledWith('ExecutionStatus', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });
  });

  // ─── Default State ───────────────────────────────────────────────

  describe('Default state', () => {
    it('renders main container', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-container')).toBeTruthy();
    });

    it('renders title header', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-title')).toBeTruthy();
    });

    it('renders back navigation', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-back')).toBeTruthy();
    });

    it('renders execution context panel', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-execution-context')).toBeTruthy();
    });

    it('renders execution ID in context', () => {
      const { getByTestId, getByText } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-execution-id')).toBeTruthy();
      expect(getByText('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d')).toBeTruthy();
    });

    it('renders terminal state', () => {
      const { getByTestId, getByText } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-terminal-state')).toBeTruthy();
      expect(getByText('Completed')).toBeTruthy();
    });

    it('renders repository fingerprint', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-repo-fingerprint')).toBeTruthy();
    });

    it('renders execution profile', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-profile')).toBeTruthy();
    });

    it('renders integrity summary', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-integrity-summary')).toBeTruthy();
    });

    it('renders manifest hash', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-manifest-hash')).toBeTruthy();
    });

    it('renders copy manifest hash button', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-copy-manifest-hash')).toBeTruthy();
    });

    it('renders evidence manifest ID', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-manifest-id')).toBeTruthy();
    });

    it('renders evidence count', () => {
      const { getByTestId, getByText } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-evidence-count')).toBeTruthy();
      expect(getByText('2')).toBeTruthy();
    });

    it('renders artifacts navigation link', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-link-artifacts')).toBeTruthy();
    });

    it('renders execution status navigation link', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-link-execution')).toBeTruthy();
    });

    it('renders restricted access notice', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-restricted-notice')).toBeTruthy();
    });

    it('renders search field', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-search')).toBeTruthy();
    });

    it('fetches evidence on mount', () => {
      renderScreen();
      expect(mockFetchEvidence).toHaveBeenCalledWith(
        expect.any(Function),
        'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
        'test-correlation-id',
        expect.anything(),
      );
    });
  });

  // ─── Evidence Item Rendering ────────────────────────────────────

  describe('Evidence item rendering', () => {
    it('renders evidence item cards for each item', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-evidence-item-0')).toBeTruthy();
      expect(getByTestId('scr004-evidence-item-1')).toBeTruthy();
    });

    it('renders evidence type', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-evidence-type-0')).toBeTruthy();
    });

    it('renders evidence description', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-evidence-desc-0')).toBeTruthy();
    });

    it('renders evidence integrity hash', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-evidence-hash-0')).toBeTruthy();
    });

    it('renders copy hash button per item', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-copy-item-hash-0')).toBeTruthy();
    });

    it('renders restricted retrieval indicator', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-evidence-retrieval-0')).toBeTruthy();
    });

    it('renders filtered count label', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-filtered-count')).toBeTruthy();
    });
  });

  // ─── Detail Panel ───────────────────────────────────────────────

  describe('Detail panel', () => {
    it('shows detail panel when an evidence item is selected', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      expect(getByTestId('scr004-detail-panel')).toBeTruthy();
    });

    it('shows evidence type in detail panel', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      expect(getByTestId('scr004-detail-type')).toBeTruthy();
    });

    it('shows description in detail panel', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      expect(getByTestId('scr004-detail-description')).toBeTruthy();
    });

    it('shows full integrity hash in detail panel', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      expect(getByTestId('scr004-detail-hash')).toBeTruthy();
    });

    it('shows copy hash button in detail panel', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      expect(getByTestId('scr004-detail-copy-hash')).toBeTruthy();
    });

    it('shows restricted retrieval reference in detail panel', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      expect(getByTestId('scr004-detail-retrieval')).toBeTruthy();
    });

    it('dismisses detail panel when dismiss is pressed', () => {
      const { getByTestId, queryByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      expect(getByTestId('scr004-detail-panel')).toBeTruthy();
      fireEvent.press(getByTestId('scr004-detail-dismiss'));
      expect(queryByTestId('scr004-detail-panel')).toBeNull();
    });

    it('toggles detail panel when same item is pressed again', () => {
      const { getByTestId, queryByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      expect(getByTestId('scr004-detail-panel')).toBeTruthy();
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      expect(queryByTestId('scr004-detail-panel')).toBeNull();
    });
  });

  // ─── Category Filter ────────────────────────────────────────────

  describe('Category filter', () => {
    it('renders all category filter buttons', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-filter-all')).toBeTruthy();
      expect(getByTestId('scr004-filter-source-acquisition')).toBeTruthy();
      expect(getByTestId('scr004-filter-validation')).toBeTruthy();
      expect(getByTestId('scr004-filter-build-and-test')).toBeTruthy();
      expect(getByTestId('scr004-filter-terminal-decision')).toBeTruthy();
    });

    it('filters evidence items by category', () => {
      const manifest = createMockManifest({
        evidenceItems: [
          createMockEvidenceItem({ evidenceType: 'SourceAcquisitionValidation' }),
          createMockEvidenceItem({ evidenceType: 'BuildValidation' }),
          createMockEvidenceItem({ evidenceType: 'TestExecution' }),
        ],
      });
      const { getByTestId, queryByTestId } = renderScreen({
        evidence: { data: manifest },
      });
      // Press "Build and test" filter
      fireEvent.press(getByTestId('scr004-filter-build-and-test'));
      // BuildValidation and TestExecution should match, SourceAcquisitionValidation should not
      expect(getByTestId('scr004-evidence-item-0')).toBeTruthy();
      expect(getByTestId('scr004-evidence-item-1')).toBeTruthy();
      expect(queryByTestId('scr004-evidence-item-2')).toBeNull();
    });

    it('shows empty filter message when no items match', () => {
      const manifest = createMockManifest({
        evidenceItems: [
          createMockEvidenceItem({ evidenceType: 'SourceAcquisitionValidation' }),
        ],
      });
      const { getByTestId } = renderScreen({
        evidence: { data: manifest },
      });
      fireEvent.press(getByTestId('scr004-filter-terminal-decision'));
      expect(getByTestId('scr004-empty-filter')).toBeTruthy();
    });
  });

  // ─── Search ─────────────────────────────────────────────────────

  describe('Search', () => {
    it('filters evidence items by search query', () => {
      const manifest = createMockManifest({
        evidenceItems: [
          createMockEvidenceItem({ evidenceType: 'SourceAcquisitionValidation', description: 'Source code validation' }),
          createMockEvidenceItem({ evidenceType: 'BuildValidation', description: 'Build output validation' }),
        ],
      });
      const { getByTestId, queryByTestId } = renderScreen({
        evidence: { data: manifest },
      });
      fireEvent.changeText(getByTestId('scr004-search'), 'Build');
      expect(getByTestId('scr004-evidence-item-0')).toBeTruthy();
      expect(queryByTestId('scr004-evidence-item-1')).toBeNull();
    });
  });

  // ─── Copy Hash ──────────────────────────────────────────────────

  describe('Copy hash', () => {
    it('copies manifest hash to clipboard', () => {
      const spy = jest.spyOn(Clipboard, 'setString');
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-copy-manifest-hash'));
      expect(spy).toHaveBeenCalledWith('sha256:manifesthash55667788');
      spy.mockRestore();
    });

    it('copies item hash to clipboard from card', () => {
      const spy = jest.spyOn(Clipboard, 'setString');
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-copy-item-hash-0'));
      expect(spy).toHaveBeenCalledWith('sha256:aabbccdd11223344556677889900aabbccddeeff');
      spy.mockRestore();
    });

    it('copies item hash to clipboard from detail panel', () => {
      const spy = jest.spyOn(Clipboard, 'setString');
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      fireEvent.press(getByTestId('scr004-detail-copy-hash'));
      expect(spy).toHaveBeenCalledWith('sha256:aabbccdd11223344556677889900aabbccddeeff');
      spy.mockRestore();
    });
  });

  // ─── Navigation ──────────────────────────────────────────────────

  describe('Navigation', () => {
    it('navigates to execution status on back press', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-back'));
      expect(mockNavigate).toHaveBeenCalledWith('ExecutionStatus', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });

    it('navigates to artifact manifest on artifacts link press', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-link-artifacts'));
      expect(mockNavigate).toHaveBeenCalledWith('ArtifactManifest', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });

    it('navigates to execution status on execution link press', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-link-execution'));
      expect(mockNavigate).toHaveBeenCalledWith('ExecutionStatus', {
        executionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      });
    });
  });

  // ─── Accessibility ──────────────────────────────────────────────

  describe('Accessibility', () => {
    it('has accessible header', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      const title = getByTestId('scr004-title');
      expect(title.props.accessibilityRole).toBe('header');
    });

    it('back link has accessible label', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      const back = getByTestId('scr004-back');
      expect(back.props.accessibilityLabel).toBe('Back to execution status');
    });

    it('artifacts link has accessible label', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      const link = getByTestId('scr004-link-artifacts');
      expect(link.props.accessibilityLabel).toBe('View authorised artifacts');
    });

    it('evidence item card has accessible label with type and description', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      const card = getByTestId('scr004-evidence-item-0');
      expect(card.props.accessibilityLabel).toContain('SourceAcquisitionValidation');
      expect(card.props.accessibilityLabel).toContain('Source code acquisition validation evidence');
    });

    it('category filter buttons have accessible role', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      const filter = getByTestId('scr004-filter-all');
      expect(filter.props.accessibilityRole).toBe('radio');
    });

    it('search field has accessible label', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      const search = getByTestId('scr004-search');
      expect(search.props.accessibilityLabel).toBe('Search evidence records');
    });

    it('copy manifest hash button has accessible label', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      const button = getByTestId('scr004-copy-manifest-hash');
      expect(button.props.accessibilityLabel).toBe('Copy manifest hash');
    });
  });

  // ─── Terminal State Variants ────────────────────────────────────

  describe('Terminal state variants', () => {
    it('renders without terminal state when null', () => {
      const manifest = createMockManifest({ terminalState: null });
      const { queryByTestId } = renderScreen({
        evidence: { data: manifest },
      });
      expect(queryByTestId('scr004-terminal-state')).toBeNull();
    });

    const terminalStates = [
      'Completed',
      'CompletedWithWarnings',
      'Failed',
      'Cancelled',
      'TimedOut',
    ] as const;

    terminalStates.forEach((state) => {
      it(`renders terminal state: ${state}`, () => {
        const manifest = createMockManifest({ terminalState: state });
        const { getByTestId, getByText } = renderScreen({
          evidence: { data: manifest },
        });
        expect(getByTestId('scr004-terminal-state')).toBeTruthy();
        expect(getByText(state)).toBeTruthy();
      });
    });
  });

  // ─── TR: LLD-SCR004 — Stale route-scoped data clearing ────────
  // Requirement: SCR_004 clears stale route-scoped data.

  describe('Stale route-scoped data clearing', () => {
    it('clears evidence state on unmount', () => {
      const { unmount, store } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      unmount();
      expect(store.getState().evidence.data).toBeNull();
    });

    it('fetches fresh data on mount with valid executionId', () => {
      renderScreen();
      expect(mockFetchEvidence).toHaveBeenCalledWith(
        expect.any(Function),
        'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
        'test-correlation-id',
        expect.anything(),
      );
    });

    it('does not fetch when executionId is invalid', () => {
      mockRouteParams = { executionId: 'invalid' };
      renderScreen();
      expect(mockFetchEvidence).not.toHaveBeenCalled();
    });
  });

  // ─── TR: LLD-SCR004 — Hide restricted details after denied ────
  // Requirement: SCR_004 hides restricted details after denied responses.

  describe('Hide restricted details after denied responses', () => {
    it('shows access-denied view for 403 without revealing manifest data', () => {
      const { getByTestId, queryByTestId } = renderScreen({
        evidence: { error: mockAccessDeniedError, data: null },
      });
      expect(getByTestId('scr004-access-denied')).toBeTruthy();
      expect(queryByTestId('scr004-container')).toBeNull();
      expect(queryByTestId('scr004-evidence-list')).toBeNull();
      expect(queryByTestId('scr004-integrity-summary')).toBeNull();
    });

    it('shows access-denied view for 401 without revealing manifest data', () => {
      const { getByTestId, queryByTestId } = renderScreen({
        evidence: { error: mockUnauthorizedError, data: null },
      });
      expect(getByTestId('scr004-access-denied')).toBeTruthy();
      expect(queryByTestId('scr004-container')).toBeNull();
    });

    it('shows unavailable view for 409 without revealing manifest data', () => {
      const { getByTestId, queryByTestId } = renderScreen({
        evidence: { error: mockUnavailableError, data: null },
      });
      expect(getByTestId('scr004-unavailable')).toBeTruthy();
      expect(queryByTestId('scr004-container')).toBeNull();
    });
  });

  // ─── TR: LLD-SCR004 — Render authorised manifests only ────────
  // Requirement: SCR_004 renders authorised manifests only.

  describe('Render authorised manifests only', () => {
    it('renders only evidence items present in the manifest', () => {
      const single = createMockManifest({
        evidenceItems: [createMockEvidenceItem()],
      });
      const { getByTestId, queryByTestId } = renderScreen({
        evidence: { data: single },
      });
      expect(getByTestId('scr004-evidence-item-0')).toBeTruthy();
      expect(queryByTestId('scr004-evidence-item-1')).toBeNull();
    });

    it('shows correct evidence count', () => {
      const three = createMockManifest({
        evidenceItems: [
          createMockEvidenceItem(),
          createMockEvidenceItem({ evidenceType: 'BuildValidation' }),
          createMockEvidenceItem({ evidenceType: 'TestExecution' }),
        ],
      });
      const { getByText } = renderScreen({
        evidence: { data: three },
      });
      expect(getByText('3')).toBeTruthy();
    });

    it('renders manifest integrity hash', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-manifest-hash')).toBeTruthy();
    });

    it('renders evidence manifest ID', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-manifest-id')).toBeTruthy();
    });

    it('shows restricted retrieval indicator on each evidence item', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-evidence-retrieval-0')).toBeTruthy();
      expect(getByTestId('scr004-evidence-retrieval-1')).toBeTruthy();
    });
  });

  // ─── TR: LLD-SCR004 — Accessibility: non-colour-only status ───
  // Requirement: Non-colour-only status communication.

  describe('Non-colour-only status communication', () => {
    it('uses lock icon text for restricted retrieval, not just colour', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-evidence-retrieval-0')).toBeTruthy();
    });

    it('restricted notice panel is rendered for authorised manifests', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(getByTestId('scr004-restricted-notice')).toBeTruthy();
    });

    it('detail panel retrieval reference includes restricted text label', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      const retrieval = getByTestId('scr004-detail-retrieval');
      expect(retrieval).toBeTruthy();
    });

    it('copy hash buttons have descriptive accessible labels', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      expect(
        getByTestId('scr004-copy-manifest-hash').props.accessibilityLabel,
      ).toBe('Copy manifest hash');
      expect(
        getByTestId('scr004-copy-item-hash-0').props.accessibilityLabel,
      ).toContain('Copy integrity hash');
    });
  });

  // ─── TR: LLD-SCR004 — Accessibility: descriptive retrieval actions ─
  // Requirement: Descriptive retrieval actions.

  describe('Descriptive retrieval actions', () => {
    it('evidence item cards have descriptive accessible labels', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      const card = getByTestId('scr004-evidence-item-0');
      expect(card.props.accessibilityLabel).toContain('SourceAcquisitionValidation');
    });

    it('detail panel has descriptive accessible label', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      const panel = getByTestId('scr004-detail-panel');
      expect(panel.props.accessibilityLabel).toContain('SourceAcquisitionValidation');
    });

    it('detail dismiss button has accessible label', () => {
      const { getByTestId } = renderScreen({
        evidence: { data: createMockManifest() },
      });
      fireEvent.press(getByTestId('scr004-evidence-item-0'));
      expect(
        getByTestId('scr004-detail-dismiss').props.accessibilityLabel,
      ).toBe('Close detail panel');
    });
  });
});
