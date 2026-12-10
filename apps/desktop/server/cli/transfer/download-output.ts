/* @layer server @kind logic */
import { access, open } from 'node:fs/promises';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { OutputChunk, OutputDownload } from './transfer.type';
import { CHUNK_BYTES } from './transfer.constants';

const exists = (path: string): Promise<boolean> => access(path).then(() => true, () => false);

const downloadOutput = async (client: AdminClient, request: OutputDownload): Promise<number> => {
  const { lobbyId, name, outPath, overwrite } = request;
  if (!overwrite && (await exists(outPath))) throw new Error(`${outPath} already exists. Add --yes to overwrite it.`);
  const file = await open(outPath, 'w');
  let offset = 0;
  try {
    for (let done = false; !done; ) {
      const chunk = (await client.call('output.get', { lobbyId, name, offset, length: CHUNK_BYTES })) as OutputChunk;
      const data = Buffer.from(chunk.data, 'base64');
      await file.write(data, 0, data.length, offset);
      offset += data.length;
      done = chunk.done || data.length === 0;
    }
  } finally {
    await file.close();
  }
  return offset;
};

export { downloadOutput };
