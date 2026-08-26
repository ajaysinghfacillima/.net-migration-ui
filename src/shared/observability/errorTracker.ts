/**
 * Adapter for the approved Observability, SIEM, and Service-Management integration.
 * Platform selection is governed externally, so the host registers its approved client
 * at application startup rather than embedding a vendor SDK or endpoint in the app.
 */
export interface ErrorTrackingClient {
  captureException: (error: Error, context: Record<string, string>) => void;
}

let client: ErrorTrackingClient | null = null;

export const setErrorTrackingClient = (nextClient: ErrorTrackingClient | null): void => {
  client = nextClient;
};

const redact = (value: string): string => value
  .replace(/(bearer|token|password|secret|key)=?\s*[^\s,;]+/gi, '$1=[REDACTED]')
  .slice(0, 512);

/** Sends only safe operational context to the configured approved telemetry provider. */
export const reportClientError = (
  value: unknown,
  context: Record<string, string | number | undefined>,
): void => {
  const hostClient = (globalThis as unknown as { __APP_ERROR_TRACKER__?: ErrorTrackingClient })
    .__APP_ERROR_TRACKER__;
  const activeClient = client ?? hostClient;
  if (!activeClient) return;
  const error = value instanceof Error ? value : new Error('Unknown client error');
  const safeContext = Object.fromEntries(
    Object.entries(context)
      .filter(([, entry]) => entry !== undefined)
      .map(([key, entry]) => [key, redact(String(entry))]),
  );
  activeClient.captureException(new Error(redact(error.message)), safeContext);
};
