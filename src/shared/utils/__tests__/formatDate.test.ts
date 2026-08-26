import { formatUtcDate, formatRelativeTime, isValidIsoDate } from '../formatDate';

describe('isValidIsoDate', () => {
  it('returns true for a valid ISO 8601 string', () => {
    expect(isValidIsoDate('2025-06-15T10:30:00Z')).toBe(true);
  });

  it('returns true for a date-only string', () => {
    expect(isValidIsoDate('2025-01-01')).toBe(true);
  });

  it('returns true for an ISO string with timezone offset', () => {
    expect(isValidIsoDate('2025-06-15T10:30:00+05:30')).toBe(true);
  });

  it('returns false for an empty string', () => {
    expect(isValidIsoDate('')).toBe(false);
  });

  it('returns false for a random non-date string', () => {
    expect(isValidIsoDate('not-a-date')).toBe(false);
  });

  it('returns false for null coerced as string', () => {
    expect(isValidIsoDate(null as unknown as string)).toBe(false);
  });

  it('returns false for undefined coerced as string', () => {
    expect(isValidIsoDate(undefined as unknown as string)).toBe(false);
  });

  it('returns false for a number coerced as string', () => {
    expect(isValidIsoDate(12345 as unknown as string)).toBe(false);
  });
});

describe('formatUtcDate', () => {
  it('formats a valid ISO date to "DD Mon YYYY, HH:MM UTC"', () => {
    const result = formatUtcDate('2025-06-15T10:30:00Z');
    expect(result).toBe('15 Jun 2025, 10:30 UTC');
  });

  it('pads single-digit day and hours with leading zeros', () => {
    const result = formatUtcDate('2025-01-05T03:07:00Z');
    expect(result).toBe('05 Jan 2025, 03:07 UTC');
  });

  it('handles midnight correctly', () => {
    const result = formatUtcDate('2025-12-31T00:00:00Z');
    expect(result).toBe('31 Dec 2025, 00:00 UTC');
  });

  it('handles end of day correctly', () => {
    const result = formatUtcDate('2025-03-01T23:59:00Z');
    expect(result).toBe('01 Mar 2025, 23:59 UTC');
  });

  it('returns empty string for an invalid date', () => {
    expect(formatUtcDate('invalid')).toBe('');
  });

  it('returns empty string for empty input', () => {
    expect(formatUtcDate('')).toBe('');
  });
});

describe('formatRelativeTime', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2025-06-15T12:00:00Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('returns "just now" for a date within the last 60 seconds', () => {
    expect(formatRelativeTime('2025-06-15T11:59:30Z')).toBe('just now');
  });

  it('returns minutes ago for a date a few minutes in the past', () => {
    expect(formatRelativeTime('2025-06-15T11:55:00Z')).toBe('5 minutes ago');
  });

  it('returns singular "1 minute ago"', () => {
    expect(formatRelativeTime('2025-06-15T11:59:00Z')).toBe('1 minute ago');
  });

  it('returns hours ago for a date a few hours in the past', () => {
    expect(formatRelativeTime('2025-06-15T09:00:00Z')).toBe('3 hours ago');
  });

  it('returns singular "1 hour ago"', () => {
    expect(formatRelativeTime('2025-06-15T11:00:00Z')).toBe('1 hour ago');
  });

  it('returns days ago for a date a few days in the past', () => {
    expect(formatRelativeTime('2025-06-12T12:00:00Z')).toBe('3 days ago');
  });

  it('returns weeks ago for a date weeks in the past', () => {
    expect(formatRelativeTime('2025-05-25T12:00:00Z')).toBe('3 weeks ago');
  });

  it('returns months ago for a date months in the past', () => {
    expect(formatRelativeTime('2025-03-15T12:00:00Z')).toBe('3 months ago');
  });

  it('returns years ago for a date over a year in the past', () => {
    expect(formatRelativeTime('2023-06-15T12:00:00Z')).toBe('2 years ago');
  });

  it('returns "in a moment" for a future date within 60 seconds', () => {
    expect(formatRelativeTime('2025-06-15T12:00:30Z')).toBe('in a moment');
  });

  it('returns "in X minutes" for a future date', () => {
    expect(formatRelativeTime('2025-06-15T12:10:00Z')).toBe('in 10 minutes');
  });

  it('returns empty string for invalid input', () => {
    expect(formatRelativeTime('invalid')).toBe('');
  });

  it('returns empty string for empty input', () => {
    expect(formatRelativeTime('')).toBe('');
  });
});
