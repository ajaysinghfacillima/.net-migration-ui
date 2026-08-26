// Validation utilities for the Autonomous .NET 10 Migration Tool

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Validates whether a string is a valid UUID (v1-v5).
 */
export const isValidUuid = (value: string): boolean => {
  if (!value || typeof value !== 'string') {
    return false;
  }
  return UUID_REGEX.test(value.trim());
};

/**
 * Validates a source reference string.
 * Source references must be non-empty, alphanumeric with allowed special characters,
 * and within the specified maximum length.
 */
export const isValidSourceReference = (
  value: string,
  maxLength: number = 500,
): boolean => {
  if (!value || typeof value !== 'string') {
    return false;
  }

  const trimmed = value.trim();

  if (trimmed.length === 0 || trimmed.length > maxLength) {
    return false;
  }

  // Must not contain control characters
  if (/[\x00-\x1F\x7F]/.test(trimmed)) {
    return false;
  }

  // Must not contain raw credentials or tokens
  if (containsProhibitedContent(trimmed)) {
    return false;
  }

  return true;
};

/**
 * Validates a cancellation reason.
 * Returns an object with { valid, error }.
 */
export const isValidCancellationReason = (
  value: string,
): { valid: boolean; error: string | null } => {
  if (!value || typeof value !== 'string') {
    return { valid: false, error: 'Cancellation reason is required.' };
  }

  const trimmed = value.trim();

  if (trimmed.length === 0) {
    return { valid: false, error: 'Cancellation reason cannot be empty.' };
  }

  if (trimmed.length > 2000) {
    return {
      valid: false,
      error: 'Cancellation reason must not exceed 2000 characters.',
    };
  }

  if (containsProhibitedContent(trimmed)) {
    return {
      valid: false,
      error: 'Cancellation reason contains prohibited content.',
    };
  }

  return { valid: true, error: null };
};

/**
 * Validates an artifact name.
 * Artifact names must be non-empty, contain only safe filename characters,
 * and be within 255 characters.
 */
export const isValidArtifactName = (value: string): boolean => {
  if (!value || typeof value !== 'string') {
    return false;
  }

  const trimmed = value.trim();

  if (trimmed.length === 0 || trimmed.length > 255) {
    return false;
  }

  // Allow alphanumeric, hyphens, underscores, dots, spaces
  // Must not start or end with a dot or space
  if (/^[.\s]|[.\s]$/.test(trimmed)) {
    return false;
  }

  // Only safe filename characters
  if (!/^[a-zA-Z0-9._\-\s()[\]]+$/.test(trimmed)) {
    return false;
  }

  // No path traversal
  if (trimmed.includes('..') || trimmed.includes('/') || trimmed.includes('\\')) {
    return false;
  }

  return true;
};

/**
 * Checks whether a string contains prohibited content such as
 * raw credentials, access tokens, private keys, or connection strings.
 */
export const containsProhibitedContent = (value: string): boolean => {
  if (!value || typeof value !== 'string') {
    return false;
  }

  const prohibitedPatterns: RegExp[] = [
    // Connection strings
    /(?:Server|Data Source|Initial Catalog|User ID|Password|Uid|Pwd)\s*=\s*[^;}\s]+/i,

    // Database URIs
    /(?:mongodb|postgres|mysql|redis|amqp|mssql):\/\/[^\s]+/i,

    // Bearer tokens
    /Bearer\s+[A-Za-z0-9\-._~+/]+=*/i,

    // API keys / secrets in key=value format
    /(?:api[_-]?key|apikey|access[_-]?token|auth[_-]?token|secret[_-]?key|client[_-]?secret)\s*[:=]\s*["']?[A-Za-z0-9\-._~+/]{8,}/i,

    // AWS access keys
    /AKIA[0-9A-Z]{16}/,

    // Private keys
    /-----BEGIN\s(?:RSA\s)?(?:PRIVATE|ENCRYPTED)\sKEY-----/,

    // JWT tokens
    /eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]+/,

    // Base64-encoded long secrets (64+ chars of base64 with common prefixes)
    /(?:password|secret|token)\s*[:=]\s*[A-Za-z0-9+/]{64,}={0,2}/i,
  ];

  for (const pattern of prohibitedPatterns) {
    if (pattern.test(value)) {
      return true;
    }
  }

  return false;
};
