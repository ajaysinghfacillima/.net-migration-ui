import { uploadLocalSourceApi } from '../api/migrationApi';
import { validateApi006LocalSourceUpload, type LocalSourceFile } from '../types';

export const ACCEPTED_LOCAL_SOURCE_TYPES = ['application/zip', 'application/gzip', 'application/x-gzip'] as const;
export const ACCEPTED_LOCAL_SOURCE_EXTENSIONS = ['.zip', '.tar.gz'] as const;
export const MAX_LOCAL_SOURCE_BYTES = 500 * 1024 * 1024;

export class UploadReferenceExpiredError extends Error {
  constructor() {
    super('The uploaded source reference has expired. Please upload the archive again.');
    this.name = 'UploadReferenceExpiredError';
  }
}

export interface DocumentPickerAdapter { pickArchive: () => Promise<LocalSourceFile>; }
let pickerAdapter: DocumentPickerAdapter | null = null;
export const setDocumentPickerAdapter = (adapter: DocumentPickerAdapter | null): void => { pickerAdapter = adapter; };

/** Selects an archive through the host-approved document picker; no filesystem path is submitted. */
export const selectLocalSourceFile = async (): Promise<LocalSourceFile> => {
  if (pickerAdapter) return pickerAdapter.pickArchive();
  throw new Error('Local file selection is unavailable on this device.');
};

export const validateLocalSourceFile = (file: LocalSourceFile): string | null => {
  if (!file || typeof file.uri !== 'string' || /[\r\n]/.test(file.uri) || !file.name || typeof file.name !== 'string') return 'The selected source archive metadata is invalid.';
  const name = file.name.toLowerCase();
  const validExtension = ACCEPTED_LOCAL_SOURCE_EXTENSIONS.some((extension) => name.endsWith(extension));
  const normalizedType = file.type?.toLowerCase() ?? null;
  const validType = normalizedType === 'application/x-zip-compressed' ? 'application/zip' : normalizedType;
  if (!validExtension || !validType || !ACCEPTED_LOCAL_SOURCE_TYPES.includes(validType as typeof ACCEPTED_LOCAL_SOURCE_TYPES[number])) {
    return 'Select a .zip or .tar.gz source archive.';
  }
  if (typeof file.size !== 'number' || !Number.isFinite(file.size) || file.size <= 0 || file.size > MAX_LOCAL_SOURCE_BYTES) {
    return 'Select a source archive no larger than 500 MB.';
  }
  return null;
};

export const uploadLocalSource = async (file: LocalSourceFile, correlationId: string, signal?: AbortSignal): Promise<string> => {
  const response = await uploadLocalSourceApi(file, correlationId, signal);
  if (!response.success || !validateApi006LocalSourceUpload(response.data)) {
    throw new Error(response.error?.message ?? 'The source archive could not be uploaded.');
  }
  if (response.data.expiresAtUtc) {
    const expiry = Date.parse(response.data.expiresAtUtc);
    if (!Number.isFinite(expiry) || expiry <= Date.now()) throw new UploadReferenceExpiredError();
  }
  return response.data.sourceReference;
};
