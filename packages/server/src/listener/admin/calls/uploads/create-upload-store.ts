/* @layer core @kind logic */
import { createHash, randomUUID } from 'node:crypto';
import type { Upload, UploadStore } from '../../admin.type';
import { MAX_UPLOAD_BYTES, MAX_UPLOADS, SHA256_PATTERN } from './uploads.constants';

const createUploadStore = (): UploadStore => {
  const uploads = new Map<string, Upload>();

  const find = (uploadId: string): Upload => {
    const upload = uploads.get(uploadId);
    if (!upload) throw new Error(`there is no upload ${uploadId}`);
    return upload;
  };

  const begin = (fileName: string, size: number, sha256: string): string => {
    if (!Number.isInteger(size) || size < 1 || size > MAX_UPLOAD_BYTES) throw new Error(`size must be a whole number from 1 to ${MAX_UPLOAD_BYTES} bytes`);
    if (!SHA256_PATTERN.test(sha256)) throw new Error('sha256 must be 64 hex characters');
    if (/[\\/]/.test(fileName)) throw new Error('fileName must be a file name, not a path');
    if (uploads.size >= MAX_UPLOADS) throw new Error('too many uploads are open at once');
    const uploadId = randomUUID();
    uploads.set(uploadId, { fileName, size, sha256: sha256.toLowerCase(), bytes: new Uint8Array(size), received: 0 });
    return uploadId;
  };

  const chunk = (uploadId: string, offset: number, data: Uint8Array): number => {
    const upload = find(uploadId);
    if (offset !== upload.received) throw new Error(`the next chunk starts at ${upload.received}, not ${offset}`);
    if (upload.received + data.length > upload.size) throw new Error('the chunk goes past the size given at begin');
    upload.bytes.set(data, offset);
    upload.received += data.length;
    return upload.received;
  };

  const take = (uploadId: string) => {
    const upload = find(uploadId);
    if (upload.received !== upload.size) throw new Error(`the upload holds ${upload.received} of ${upload.size} bytes`);
    if (createHash('sha256').update(upload.bytes).digest('hex') !== upload.sha256) throw new Error('the upload does not match its sha256');
    return { fileName: upload.fileName, bytes: upload.bytes };
  };

  return { begin, chunk, take, forget: (uploadId) => void uploads.delete(uploadId), clear: () => uploads.clear() };
};

export { createUploadStore };
