// TR: LLD-SEC-MSG
// Message sanitization utilities to prevent leaking sensitive data to the UI

import type { ApiError } from '../api/apiCaller';

/**
 * Patterns that indicate sensitive content that must be stripped from
 * user-facing error messages.
 */
const SENSITIVE_PATTERNS: RegExp[] = [
  // Connection strings (SQL Server, PostgreSQL, MySQL, MongoDB, Redis, etc.)
  /(?:Server|Data Source|Host|Initial Catalog|Database|User ID|Password|Uid|Pwd)\s*=\s*[^;}\s]+/gi,
  /(?:mongodb|postgres|mysql|redis|amqp|mssql):\/\/[^\s"']+/gi,

  // Bearer tokens and API keys
  /Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi,
  /(?:api[_-]?key|apikey|access[_-]?token|auth[_-]?token|secret[_-]?key)\s*[:=]\s*["']?[A-Za-z0-9\-._~+/]{8,}["']?/gi,

  // AWS keys
  /AKIA[0-9A-Z]{16}/g,

  // Private keys / certificates
  /-----BEGIN\s(?:RSA\s)?(?:PRIVATE|ENCRYPTED)\sKEY-----[\s\S]*?-----END\s(?:RSA\s)?(?:PRIVATE|ENCRYPTED)\sKEY-----/g,

  // Internal file paths (Windows and Unix)
  /[A-Z]:\\(?:Users|Windows|Program Files)[^\s"']+/gi,
  /\/(?:home|usr|var|etc|opt|srv)\/[^\s"']+/gi,

  // Stack traces (.NET)
  /\s+at\s+\S+\.\S+\([^)]*\)\s+in\s+\S+:line\s+\d+/g,

  // Stack traces (generic)
  /\s+at\s+\S+\([^)]*\)(?:\s+at\s+\S+\([^)]*\))*/g,

  // Hex-encoded secrets (32+ chars)
  /(?:secret|password|token|key)\s*[:=]\s*[0-9a-f]{32,}/gi,

  // JWT tokens
  /eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g,

  // Email addresses in error contexts (may reveal internal users)
  /[\w.+-]+@[\w-]+\.[\w.-]+/g,

  // IP addresses with ports
  /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}:\d{1,5}\b/g,
];

/**
 * Generic safe fallback messages by error code prefix.
 */
const SAFE_FALLBACK_MESSAGES: Record<string, string> = {
  HTTP_400: 'Invalid request. Please review your input and try again.',
  HTTP_401: 'Authentication required. Please sign in again.',
  HTTP_403: 'You do not have permission to perform this action.',
  HTTP_404: 'The requested resource was not found.',
  HTTP_409: 'A conflict occurred. Please refresh and try again.',
  HTTP_422: 'The request could not be processed. Please check your input.',
  HTTP_429: 'Too many requests. Please wait a moment and try again.',
  HTTP_500: 'An internal error occurred. Please try again later.',
  HTTP_502: 'The service is temporarily unavailable.',
  HTTP_503: 'The service is currently unavailable. Please try again later.',
  TIMEOUT: 'The request timed out. Please check your connection.',
  NETWORK_ERROR: 'A network error occurred. Please check your connection.',
};

/**
 * Strips sensitive content from a message string.
 * Replaces matched patterns with [REDACTED].
 */
export const sanitizeErrorMessage = (message: string): string => {
  if (!message || typeof message !== 'string') {
    return 'An unexpected error occurred.';
  }

  let sanitized = message;

  for (const pattern of SENSITIVE_PATTERNS) {
    // Reset lastIndex for global patterns
    pattern.lastIndex = 0;
    sanitized = sanitized.replace(pattern, '[REDACTED]');
  }

  // If the entire message is mostly redacted, return a generic fallback
  const redactedCount = (sanitized.match(/\[REDACTED\]/g) || []).length;
  const totalWords = sanitized.split(/\s+/).length;

  if (redactedCount > 0 && redactedCount / totalWords > 0.5) {
    return 'An error occurred. Please contact support if the issue persists.';
  }

  return sanitized.trim();
};

/**
 * Checks whether a message is safe to display to the user as-is
 * (i.e., it does not contain any sensitive patterns).
 */
export const isUserSafeMessage = (message: string): boolean => {
  if (!message || typeof message !== 'string') {
    return false;
  }

  for (const pattern of SENSITIVE_PATTERNS) {
    pattern.lastIndex = 0;
    if (pattern.test(message)) {
      return false;
    }
  }

  return true;
};

/**
 * Maps an ApiError to a safe display object suitable for rendering
 * in the UI. Sanitizes the message and provides a trace ID for support.
 */
export const createSafeErrorDisplay = (
  error: ApiError,
): { code: string; message: string; traceId: string } => {
  const safeMessage = isUserSafeMessage(error.message)
    ? error.message
    : sanitizeErrorMessage(error.message);

  // If after sanitization the message is unhelpful, fall back to a standard message
  const fallback = SAFE_FALLBACK_MESSAGES[error.code];
  const displayMessage =
    safeMessage === 'An unexpected error occurred.' && fallback
      ? fallback
      : safeMessage;

  return {
    code: error.code,
    message: displayMessage,
    traceId: error.traceId ?? 'N/A',
  };
};
