import {
  sanitizeErrorMessage,
  isUserSafeMessage,
  createSafeErrorDisplay,
} from '../sanitizeMessage';
import type { ApiError } from '../../api/apiCaller';

describe('sanitizeErrorMessage', () => {
  it('returns the message unchanged when it contains no sensitive data', () => {
    const msg = 'Something went wrong. Please try again.';
    expect(sanitizeErrorMessage(msg)).toBe(msg);
  });

  it('strips SQL Server connection strings', () => {
    const msg = 'Error: Server=myserver;Database=mydb;User ID=admin;Password=secret123';
    const result = sanitizeErrorMessage(msg);
    expect(result).not.toContain('myserver');
    expect(result).not.toContain('secret123');
    // When most of the message is redacted, a generic fallback is returned
    expect(
      result.includes('[REDACTED]') ||
        result === 'An error occurred. Please contact support if the issue persists.',
    ).toBe(true);
  });

  it('strips PostgreSQL URIs', () => {
    const msg = 'Failed to connect: postgres://user:pass@host:5432/db';
    const result = sanitizeErrorMessage(msg);
    expect(result).not.toContain('user:pass');
    expect(result).toContain('[REDACTED]');
  });

  it('strips Bearer tokens', () => {
    const msg = 'Authorization failed with Bearer eyJhbGciOiJIUzI1NiJ9.test.sig';
    const result = sanitizeErrorMessage(msg);
    expect(result).not.toContain('eyJhbGciOiJIUzI1NiJ9');
    expect(result).toContain('[REDACTED]');
  });

  it('strips API key patterns', () => {
    const msg = 'Error: api_key=abcdefghijklmnop';
    const result = sanitizeErrorMessage(msg);
    expect(result).not.toContain('abcdefghijklmnop');
    expect(result).toContain('[REDACTED]');
  });

  it('strips Windows file paths', () => {
    const msg = 'File not found: C:\\Users\\admin\\Documents\\secret.txt';
    const result = sanitizeErrorMessage(msg);
    expect(result).not.toContain('C:\\Users\\admin');
    expect(result).toContain('[REDACTED]');
  });

  it('strips Unix file paths', () => {
    const msg = 'Error reading /home/deploy/.ssh/id_rsa';
    const result = sanitizeErrorMessage(msg);
    expect(result).not.toContain('/home/deploy');
    expect(result).toContain('[REDACTED]');
  });

  it('strips .NET stack traces', () => {
    const msg =
      'Exception occurred at MyApp.Services.UserService.GetUser(Int32 id) in /home/src/Services/UserService.cs:line 42';
    const result = sanitizeErrorMessage(msg);
    expect(result).toContain('[REDACTED]');
  });

  it('strips JWT tokens', () => {
    const msg =
      'Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dozjgNryP4J3jVmNHl0w5N_XgL0n3I9PlFUP0THsR8U';
    const result = sanitizeErrorMessage(msg);
    expect(result).not.toContain('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9');
    expect(result).toContain('[REDACTED]');
  });

  it('strips email addresses', () => {
    const msg = 'Contact admin@internal-corp.com for help';
    const result = sanitizeErrorMessage(msg);
    expect(result).not.toContain('admin@internal-corp.com');
    expect(result).toContain('[REDACTED]');
  });

  it('strips IP addresses with ports', () => {
    const msg = 'Cannot connect to 192.168.1.100:8080';
    const result = sanitizeErrorMessage(msg);
    expect(result).not.toContain('192.168.1.100:8080');
    expect(result).toContain('[REDACTED]');
  });

  it('strips AWS access keys', () => {
    const msg = 'Key: AKIAIOSFODNN7EXAMPLE';
    const result = sanitizeErrorMessage(msg);
    expect(result).not.toContain('AKIAIOSFODNN7EXAMPLE');
    expect(result).toContain('[REDACTED]');
  });

  it('returns generic fallback when the message is mostly redacted', () => {
    const msg = 'Server=db.example.com;User ID=admin;Password=secret';
    const result = sanitizeErrorMessage(msg);
    expect(result).toBe(
      'An error occurred. Please contact support if the issue persists.',
    );
  });

  it('returns fallback for null input', () => {
    expect(sanitizeErrorMessage(null as unknown as string)).toBe(
      'An unexpected error occurred.',
    );
  });

  it('returns fallback for undefined input', () => {
    expect(sanitizeErrorMessage(undefined as unknown as string)).toBe(
      'An unexpected error occurred.',
    );
  });

  it('returns fallback for empty string', () => {
    expect(sanitizeErrorMessage('')).toBe('An unexpected error occurred.');
  });
});

describe('isUserSafeMessage', () => {
  it('returns true for a clean message', () => {
    expect(isUserSafeMessage('Something went wrong.')).toBe(true);
  });

  it('returns false when message contains a connection string', () => {
    expect(isUserSafeMessage('Server=myserver;Password=secret')).toBe(false);
  });

  it('returns false when message contains a Bearer token', () => {
    expect(isUserSafeMessage('Bearer abc123defg')).toBe(false);
  });

  it('returns false when message contains a JWT', () => {
    expect(
      isUserSafeMessage(
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIn0.sig',
      ),
    ).toBe(false);
  });

  it('returns false for null input', () => {
    expect(isUserSafeMessage(null as unknown as string)).toBe(false);
  });

  it('returns false for empty string', () => {
    expect(isUserSafeMessage('')).toBe(false);
  });

  it('returns false when message contains an email', () => {
    expect(isUserSafeMessage('Error for user@corp.com')).toBe(false);
  });
});

describe('createSafeErrorDisplay', () => {
  it('maps a safe ApiError to display object unchanged', () => {
    const error: ApiError = {
      code: 'HTTP_400',
      message: 'Invalid input provided.',
      details: null,
      traceId: 'trace-123',
      status: 400,
    };
    const result = createSafeErrorDisplay(error);
    expect(result).toEqual({
      code: 'HTTP_400',
      message: 'Invalid input provided.',
      traceId: 'trace-123',
    });
  });

  it('sanitizes an unsafe message in ApiError', () => {
    const error: ApiError = {
      code: 'HTTP_500',
      message: 'Error at Server=db.corp.com;User ID=sa;Password=p@ss',
      details: null,
      traceId: 'trace-456',
      status: 500,
    };
    const result = createSafeErrorDisplay(error);
    expect(result.message).not.toContain('p@ss');
    expect(result.message).not.toContain('db.corp.com');
    expect(result.traceId).toBe('trace-456');
    expect(result.code).toBe('HTTP_500');
  });

  it('returns N/A for traceId when not provided', () => {
    const error: ApiError = {
      code: 'HTTP_404',
      message: 'Not found.',
      details: null,
      traceId: null,
      status: 404,
    };
    const result = createSafeErrorDisplay(error);
    expect(result.traceId).toBe('N/A');
  });

  it('falls back to standard message when sanitized message is generic and a fallback exists', () => {
    const error: ApiError = {
      code: 'NETWORK_ERROR',
      message: '',
      details: null,
      traceId: null,
      status: 0,
    };
    const result = createSafeErrorDisplay(error);
    expect(result.message).toBe(
      'A network error occurred. Please check your connection.',
    );
  });

  it('uses TIMEOUT fallback for timeout code', () => {
    const error: ApiError = {
      code: 'TIMEOUT',
      message: '',
      details: null,
      traceId: null,
      status: 0,
    };
    const result = createSafeErrorDisplay(error);
    expect(result.message).toBe(
      'The request timed out. Please check your connection.',
    );
  });
});
