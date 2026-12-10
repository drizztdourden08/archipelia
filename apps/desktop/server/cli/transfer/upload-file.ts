/* @layer server @kind logic */
import { open, stat } from 'node:fs/promises';
import { basename } from 'node:path';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { hashFile } from './hash-file';
import { CHUNK_BYTES } from './transfer.constants';

const uploadFile = async (client: AdminClient, path: string): Promise<string> => {
  const { size } = await stat(path);
  const sha256 = await hashFile(path);
  const begun = (await client.call('game.upload.begin', { fileName: basename(path), size, sha256 })) as { uploadId: string };
  const file = await open(path, 'r');
  try {
    const buffer = Buffer.alloc(CHUNK_BYTES);
    for (let offset = 0; offset < size; ) {
      const { bytesRead } = await file.read(buffer, 0, CHUNK_BYTES, offset);
      await client.call('game.upload.chunk', { uploadId: begun.uploadId, offset, data: buffer.subarray(0, bytesRead).toString('base64') });
      offset += bytesRead;
    }
  } finally {
    await file.close();
  }
  return begun.uploadId;
};

export { uploadFile };
