/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { downloadOutput } from '../../transfer/download-output';
import type { OutputEntry } from './files.type';
import { pickOutput } from './pick-output';

type FileRequest = { kind: string; slot?: string; out?: string; overwrite: boolean };

const getFile = async (client: AdminClient, lobbyId: string, request: FileRequest): Promise<{ name: string; path: string; bytes: number }> => {
  const { files } = (await client.call('output.list', { lobbyId })) as { files: OutputEntry[] };
  const entry = pickOutput(files, request.kind, request.slot);
  const path = request.out ?? entry.name.split('/').pop() ?? entry.name;
  const bytes = await downloadOutput(client, lobbyId, entry.name, path, { overwrite: request.overwrite });
  return { name: entry.name, path, bytes };
};

export { getFile };
