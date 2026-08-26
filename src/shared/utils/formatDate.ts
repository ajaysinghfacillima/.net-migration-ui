// Date formatting utilities for the Autonomous .NET 10 Migration Tool

const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

/**
 * Formats an ISO 8601 date string to "DD Mon YYYY, HH:MM UTC".
 * Returns an empty string if the input is invalid.
 */
export const formatUtcDate = (isoString: string): string => {
  if (!isValidIsoDate(isoString)) {
    return '';
  }

  const date = new Date(isoString);
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = MONTHS_SHORT[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');

  return `${day} ${month} ${year}, ${hours}:${minutes} UTC`;
};

/**
 * Formats an ISO 8601 date string to a relative time string
 * (e.g., "2 hours ago", "just now", "in 5 minutes").
 */
export const formatRelativeTime = (isoString: string): string => {
  if (!isValidIsoDate(isoString)) {
    return '';
  }

  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const absDiffMs = Math.abs(diffMs);
  const isPast = diffMs >= 0;

  const seconds = Math.floor(absDiffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  const format = (value: number, unit: string): string => {
    const plural = value !== 1 ? 's' : '';
    const label = `${value} ${unit}${plural}`;
    return isPast ? `${label} ago` : `in ${label}`;
  };

  if (seconds < 60) return isPast ? 'just now' : 'in a moment';
  if (minutes < 60) return format(minutes, 'minute');
  if (hours < 24) return format(hours, 'hour');
  if (days < 7) return format(days, 'day');
  if (weeks < 5) return format(weeks, 'week');
  if (months < 12) return format(months, 'month');
  return format(years, 'year');
};

/**
 * Validates whether a string is a valid ISO 8601 date.
 */
export const isValidIsoDate = (value: string): boolean => {
  if (!value || typeof value !== 'string') {
    return false;
  }
  const date = new Date(value);
  return !isNaN(date.getTime());
};
