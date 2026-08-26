import { uploadLocalSourceApi } from '../../api/migrationApi';
import { selectLocalSourceFile, setDocumentPickerAdapter, uploadLocalSource, UploadReferenceExpiredError, validateLocalSourceFile } from '../localUploadService';

jest.mock('../../api/migrationApi', () => ({ uploadLocalSourceApi: jest.fn() }));
const mockUpload = uploadLocalSourceApi as jest.MockedFunction<typeof uploadLocalSourceApi>;
const file = { uri: 'content://archive.zip', name: 'archive.zip', type: 'application/zip', size: 1024 };

describe('local upload service', () => {
  afterEach(() => { setDocumentPickerAdapter(null); jest.clearAllMocks(); });

  it('reports controlled unavailability when no picker is registered', async () => {
    await expect(selectLocalSourceFile()).rejects.toThrow('unavailable');
  });

  it('validates archive metadata and size before upload', () => {
    expect(validateLocalSourceFile(file)).toBeNull();
    expect(validateLocalSourceFile({ ...file, size: 0 })).toContain('no larger');
    expect(validateLocalSourceFile({ ...file, name: 'archive.exe' })).toContain('.zip');
  });

  it('rejects expired backend upload references', async () => {
    mockUpload.mockResolvedValue({ success: true, data: { sourceReference: 'migration-source://opaque-id', expiresAtUtc: '2020-01-01T00:00:00.000Z' }, error: null, status: 201, traceId: 'trace' });
    await expect(uploadLocalSource(file, 'correlation')).rejects.toBeInstanceOf(UploadReferenceExpiredError);
  });

  it('surfaces upload failure without submitting a local path', async () => {
    mockUpload.mockResolvedValue({ success: false, data: null, error: { code: 'ABORTED', message: 'The request was cancelled.', details: null, traceId: null, status: 0 }, status: 0, traceId: null });
    await expect(uploadLocalSource(file, 'correlation')).rejects.toThrow('cancelled');
  });
});
