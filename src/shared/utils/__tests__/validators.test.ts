import {
  isValidUuid,
  isValidSourceReference,
  isValidCancellationReason,
  isValidArtifactName,
  containsProhibitedContent,
} from '../validators';

describe('isValidUuid', () => {
  it('accepts a valid v4 UUID', () => {
    expect(isValidUuid('550e8400-e29b-41d4-a716-446655440000')).toBe(true);
  });

  it('accepts a valid v1 UUID', () => {
    expect(isValidUuid('6ba7b810-9dad-11d1-80b4-00c04fd430c8')).toBe(true);
  });

  it('accepts uppercase UUIDs', () => {
    expect(isValidUuid('550E8400-E29B-41D4-A716-446655440000')).toBe(true);
  });

  it('accepts a UUID with leading/trailing whitespace (trimmed internally)', () => {
    expect(isValidUuid('  550e8400-e29b-41d4-a716-446655440000  ')).toBe(true);
  });

  it('rejects an empty string', () => {
    expect(isValidUuid('')).toBe(false);
  });

  it('rejects a string that is not a UUID', () => {
    expect(isValidUuid('not-a-uuid')).toBe(false);
  });

  it('rejects a UUID missing dashes', () => {
    expect(isValidUuid('550e8400e29b41d4a716446655440000')).toBe(false);
  });

  it('rejects null', () => {
    expect(isValidUuid(null as unknown as string)).toBe(false);
  });

  it('rejects undefined', () => {
    expect(isValidUuid(undefined as unknown as string)).toBe(false);
  });

  it('rejects a UUID with invalid version digit', () => {
    expect(isValidUuid('550e8400-e29b-61d4-a716-446655440000')).toBe(false);
  });

  it('rejects a UUID with invalid variant digit', () => {
    expect(isValidUuid('550e8400-e29b-41d4-c716-446655440000')).toBe(false);
  });
});

describe('isValidSourceReference', () => {
  it('accepts a simple alphanumeric reference', () => {
    expect(isValidSourceReference('my-repo-ref-123')).toBe(true);
  });

  it('accepts a reference at the default max length boundary', () => {
    const ref = 'a'.repeat(500);
    expect(isValidSourceReference(ref)).toBe(true);
  });

  it('rejects a reference that exceeds the default max length', () => {
    const ref = 'a'.repeat(501);
    expect(isValidSourceReference(ref)).toBe(false);
  });

  it('respects a custom maxLength', () => {
    const ref = 'a'.repeat(10);
    expect(isValidSourceReference(ref, 5)).toBe(false);
    expect(isValidSourceReference(ref, 10)).toBe(true);
  });

  it('rejects an empty string', () => {
    expect(isValidSourceReference('')).toBe(false);
  });

  it('rejects a whitespace-only string', () => {
    expect(isValidSourceReference('   ')).toBe(false);
  });

  it('rejects strings with control characters', () => {
    expect(isValidSourceReference('hello\x00world')).toBe(false);
    expect(isValidSourceReference('test\x1F')).toBe(false);
  });

  it('rejects strings containing prohibited content like tokens', () => {
    expect(
      isValidSourceReference('Bearer eyJhbGciOiJIUzI1NiJ9.test.sig'),
    ).toBe(false);
  });

  it('rejects null', () => {
    expect(isValidSourceReference(null as unknown as string)).toBe(false);
  });
});

describe('isValidCancellationReason', () => {
  it('rejects an empty string', () => {
    const result = isValidCancellationReason('');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Cancellation reason is required.');
  });

  it('rejects whitespace-only strings', () => {
    const result = isValidCancellationReason('     ');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Cancellation reason cannot be empty.');
  });

  it('accepts a one-character meaningful reason', () => {
    const result = isValidCancellationReason('x');
    expect(result.valid).toBe(true);
    expect(result.error).toBeNull();
  });

  it('rejects reasons longer than 2000 characters', () => {
    const reason = 'a'.repeat(2001);
    const result = isValidCancellationReason(reason);
    expect(result.valid).toBe(false);
    expect(result.error).toBe(
      'Cancellation reason must not exceed 2000 characters.',
    );
  });

  it('accepts a valid reason with exactly 1 character', () => {
    const result = isValidCancellationReason('1234567890');
    expect(result.valid).toBe(true);
    expect(result.error).toBeNull();
  });

  it('accepts a valid reason with exactly 2000 characters', () => {
    const reason = 'a'.repeat(2000);
    const result = isValidCancellationReason(reason);
    expect(result.valid).toBe(true);
    expect(result.error).toBeNull();
  });

  it('accepts a normal valid reason', () => {
    const result = isValidCancellationReason(
      'This migration is no longer needed because the project was cancelled.',
    );
    expect(result.valid).toBe(true);
    expect(result.error).toBeNull();
  });

  it('rejects reasons containing prohibited content', () => {
    const result = isValidCancellationReason(
      'Cancel because password=supersecretvalue12345678',
    );
    expect(result.valid).toBe(false);
    expect(result.error).toBe(
      'Cancellation reason contains prohibited content.',
    );
  });

  it('rejects null input', () => {
    const result = isValidCancellationReason(null as unknown as string);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Cancellation reason is required.');
  });
});

describe('isValidArtifactName', () => {
  it('accepts a simple valid name', () => {
    expect(isValidArtifactName('migration-report.pdf')).toBe(true);
  });

  it('accepts names with parentheses and brackets', () => {
    expect(isValidArtifactName('report (final) [v2]')).toBe(true);
  });

  it('accepts names with underscores and hyphens', () => {
    expect(isValidArtifactName('build_log-2025-06-15')).toBe(true);
  });

  it('rejects empty string', () => {
    expect(isValidArtifactName('')).toBe(false);
  });

  it('rejects null', () => {
    expect(isValidArtifactName(null as unknown as string)).toBe(false);
  });

  it('rejects names starting with a dot', () => {
    expect(isValidArtifactName('.hidden')).toBe(false);
  });

  it('rejects names ending with a dot', () => {
    expect(isValidArtifactName('file.')).toBe(false);
  });

  it('trims leading space and accepts if result is valid', () => {
    // The validator trims the input, so " file.txt" becomes "file.txt" which is valid
    expect(isValidArtifactName(' file.txt')).toBe(true);
  });

  it('trims trailing space and accepts if result is valid', () => {
    // The validator trims the input, so "file.txt " becomes "file.txt" which is valid
    expect(isValidArtifactName('file.txt ')).toBe(true);
  });

  it('rejects path traversal with ".."', () => {
    expect(isValidArtifactName('../../etc/passwd')).toBe(false);
  });

  it('rejects names containing forward slashes', () => {
    expect(isValidArtifactName('path/to/file')).toBe(false);
  });

  it('rejects names containing backslashes', () => {
    expect(isValidArtifactName('path\\to\\file')).toBe(false);
  });

  it('rejects names with special characters like @', () => {
    expect(isValidArtifactName('file@name')).toBe(false);
  });

  it('rejects names longer than 255 characters', () => {
    expect(isValidArtifactName('a'.repeat(256))).toBe(false);
  });

  it('accepts names at exactly 255 characters', () => {
    expect(isValidArtifactName('a'.repeat(255))).toBe(true);
  });
});

describe('containsProhibitedContent', () => {
  it('returns false for clean text', () => {
    expect(containsProhibitedContent('This is a normal message')).toBe(false);
  });

  it('returns false for null', () => {
    expect(containsProhibitedContent(null as unknown as string)).toBe(false);
  });

  it('returns false for empty string', () => {
    expect(containsProhibitedContent('')).toBe(false);
  });

  it('detects connection strings', () => {
    expect(
      containsProhibitedContent('Server=mydb.example.com;Password=secret'),
    ).toBe(true);
  });

  it('detects database URIs', () => {
    expect(
      containsProhibitedContent('mongodb://user:pass@host:27017/db'),
    ).toBe(true);
  });

  it('detects Bearer tokens', () => {
    expect(
      containsProhibitedContent('Bearer abc123def456ghi789jkl0'),
    ).toBe(true);
  });

  it('detects api_key patterns', () => {
    expect(
      containsProhibitedContent('api_key=abcdefghijklmnop'),
    ).toBe(true);
  });

  it('detects access_token patterns', () => {
    expect(
      containsProhibitedContent('access_token: abcdefghijklmnop'),
    ).toBe(true);
  });

  it('detects AWS access keys', () => {
    expect(containsProhibitedContent('AKIAIOSFODNN7EXAMPLE')).toBe(true);
  });

  it('detects private key headers', () => {
    expect(
      containsProhibitedContent('-----BEGIN PRIVATE KEY-----'),
    ).toBe(true);
  });

  it('detects JWT tokens', () => {
    expect(
      containsProhibitedContent(
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dozjgNryP4J3jVmNHl0w5N_XgL0n3I9PlFUP0THsR8U',
      ),
    ).toBe(true);
  });

  it('detects password patterns with long hex values', () => {
    expect(
      containsProhibitedContent(
        'password=' + 'a1b2c3d4'.repeat(8),
      ),
    ).toBe(true);
  });

  it('detects client_secret patterns', () => {
    expect(
      containsProhibitedContent('client_secret=mysecretvaluethatislong'),
    ).toBe(true);
  });
});
