/**
 * Critical flow contract tests. They run in Jest because the app's native test
 * harness is React Native; API boundaries are mocked rather than contacting a service.
 */
import { validateLocalSourceFile } from '@/features/migration/services/localUploadService';
import { isValidCancellationReason } from '@/shared/utils/validators';
import { navigationLinking } from '@/navigation/linking';

describe('migration submission and cancellation flow contracts', () => {
  it('accepts only an approved local source archive before API_006 upload', () => {
    expect(validateLocalSourceFile({
      uri: 'content://safe/source.zip', name: 'source.zip', type: 'application/zip', size: 1024,
    })).toBeNull();
    expect(validateLocalSourceFile({
      uri: 'content://unsafe/source.exe', name: 'source.exe', type: 'application/octet-stream', size: 1024,
    })).toBe('Select a .zip or .tar.gz source archive.');
  });

  it('exposes the cancellation route and rejects a blank cancellation request', () => {
    expect(navigationLinking.config?.screens).toMatchObject({
      CancelMigration: 'migrations/:executionId/cancel',
    });
    expect(isValidCancellationReason('').valid).toBe(false);
    expect(isValidCancellationReason('Operator requested cancellation').valid).toBe(true);
  });
});
