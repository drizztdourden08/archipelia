/* @layer core @kind logic */
import type { AdminEvent, AdminSession } from './admin.type';
import { createUploadStore } from './calls/uploads/create-upload-store';

const createAdminSession = (emit: (event: AdminEvent) => void): AdminSession => {
  const uploads = createUploadStore();
  const follows = new Map<string, () => void>();
  const close = () => {
    follows.forEach((stop) => stop());
    follows.clear();
    uploads.clear();
  };
  return { emit, uploads, follows, close };
};

export { createAdminSession };
