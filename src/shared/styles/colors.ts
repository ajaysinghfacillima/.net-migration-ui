// Color constants for the Autonomous .NET 10 Migration Tool

// Brand colors
export const PRIMARY = '#3B82F6';
export const PRIMARY_LIGHT = '#60A5FA';
export const PRIMARY_DARK = '#2563EB';
export const SECONDARY = '#64748B';
export const SECONDARY_LIGHT = '#94A3B8';
export const SECONDARY_DARK = '#475569';

// Background colors
export const BACKGROUND_LIGHT = '#F8FAFC';
export const BACKGROUND_DARK = '#0B1220';
export const SURFACE_LIGHT = '#FFFFFF';
export const SURFACE_DARK = '#111827';

// Text colors
export const TEXT_PRIMARY_LIGHT = '#0F172A';
export const TEXT_PRIMARY_DARK = '#E5E7EB';
export const TEXT_SECONDARY_LIGHT = '#64748B';
export const TEXT_SECONDARY_DARK = '#94A3B8';

// Semantic colors
export const ERROR = '#DC3545';
export const ERROR_LIGHT = '#F87171';
export const ERROR_DARK = '#B91C1C';
export const WARNING = '#F59E0B';
export const WARNING_LIGHT = '#FBBF24';
export const WARNING_DARK = '#D97706';
export const SUCCESS = '#22C55E';
export const SUCCESS_LIGHT = '#4ADE80';
export const SUCCESS_DARK = '#16A34A';
export const INFO = '#3B82F6';
export const INFO_LIGHT = '#60A5FA';
export const INFO_DARK = '#2563EB';

// Border colors
export const BORDER_LIGHT = '#E2E8F0';
export const BORDER_DARK = '#1E293B';

// Disabled / placeholder
export const DISABLED_LIGHT = '#CBD5E1';
export const DISABLED_DARK = '#374151';
export const PLACEHOLDER_LIGHT = '#94A3B8';
export const PLACEHOLDER_DARK = '#6B7280';

// Execution state badge colors
export const EXECUTION_STATE_COLORS: Record<string, { background: string; text: string; border: string }> = {
  Pending: { background: '#F1F5F9', text: '#475569', border: '#CBD5E1' },
  Queued: { background: '#EFF6FF', text: '#1D4ED8', border: '#93C5FD' },
  Initializing: { background: '#EFF6FF', text: '#2563EB', border: '#93C5FD' },
  Analyzing: { background: '#FFF7ED', text: '#C2410C', border: '#FDBA74' },
  PlanningMigration: { background: '#FFF7ED', text: '#EA580C', border: '#FDBA74' },
  ExecutingMigration: { background: '#FFFBEB', text: '#B45309', border: '#FCD34D' },
  RunningValidation: { background: '#ECFDF5', text: '#059669', border: '#6EE7B7' },
  GeneratingReport: { background: '#EFF6FF', text: '#2563EB', border: '#93C5FD' },
  AwaitingApproval: { background: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
  Approved: { background: '#ECFDF5', text: '#047857', border: '#6EE7B7' },
  Completed: { background: '#DCFCE7', text: '#15803D', border: '#86EFAC' },
  CompletedWithWarnings: { background: '#FEF9C3', text: '#854D0E', border: '#FDE047' },
  Failed: { background: '#FEF2F2', text: '#B91C1C', border: '#FCA5A5' },
  Cancelled: { background: '#F1F5F9', text: '#64748B', border: '#CBD5E1' },
  CancellationRequested: { background: '#FFF1F2', text: '#9F1239', border: '#FDA4AF' },
} as const;

// Phase status colors
export const PHASE_STATUS_COLORS: Record<string, { background: string; text: string }> = {
  NotStarted: { background: '#F1F5F9', text: '#64748B' },
  InProgress: { background: '#EFF6FF', text: '#2563EB' },
  Completed: { background: '#DCFCE7', text: '#15803D' },
  CompletedWithWarnings: { background: '#FEF9C3', text: '#854D0E' },
  Failed: { background: '#FEF2F2', text: '#B91C1C' },
  Skipped: { background: '#F1F5F9', text: '#94A3B8' },
  Cancelled: { background: '#F1F5F9', text: '#64748B' },
  Blocked: { background: '#FEF2F2', text: '#DC2626' },
  Retrying: { background: '#FFFBEB', text: '#D97706' },
} as const;

// Finding severity colors
export const SEVERITY_COLORS: Record<string, string> = {
  Critical: '#DC2626',
  High: '#EA580C',
  Medium: '#D97706',
  Low: '#2563EB',
  Info: '#64748B',
} as const;
