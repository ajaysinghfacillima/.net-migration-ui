import { useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';

/**
 * Hook that generates a stable correlation ID (UUID v4) for the lifetime
 * of the component. Optionally accepts an existing ID to reuse.
 *
 * Use this to attach X-Correlation-ID headers to API calls for
 * distributed tracing.
 */
export const useCorrelationId = (existingId?: string): string => {
  const idRef = useRef<string>(existingId ?? uuidv4());
  return idRef.current;
};

/**
 * Generate a one-off correlation ID outside of React component context.
 */
export const generateCorrelationId = (): string => uuidv4();
