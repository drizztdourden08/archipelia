/* @layer core @kind logic */
import type { AdminHandler } from '../../admin.type';
import { adminParams } from '../../admin-params';

const sizeOf = (value: unknown, key: string): number => {
  if (typeof value !== 'number') throw new Error(`the request needs ${key} as a number`);
  return value;
};

const gameUploadCalls: Record<string, AdminHandler> = {
  'game.upload.begin': (_deps, request, session) => {
    const params = adminParams(request);
    const uploadId = session.uploads.begin(params.text('fileName'), sizeOf(request.size, 'size'), params.text('sha256'));
    return Promise.resolve({ uploadId });
  },
  'game.upload.chunk': (_deps, request, session) => {
    const params = adminParams(request);
    const received = session.uploads.chunk(params.text('uploadId'), sizeOf(request.offset, 'offset'), Buffer.from(params.text('data'), 'base64'));
    return Promise.resolve({ received });
  },
};

export { gameUploadCalls };
