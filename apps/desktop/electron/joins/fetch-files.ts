/* @layer electron-main @kind logic */
import type { LobbyStarted } from '@drizztdourden08/archipelia-lobby-protocol';
import { fetchSlotFiles } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { assertSafeName } from '@drizztdourden08/brock-core/storage';
import type { JoinFile } from '../../src/joins/joins.type';
import { FILES_DIR } from './joins.constants';
import type { JoinRun } from './joins.type';

const save = async (run: JoinRun, name: string, bytes: Uint8Array) => {
  const rel = `${FILES_DIR}/${assertSafeName(run.current().id, 'join id')}/${assertSafeName(name, 'file name')}`;
  await run.files.writeBytes(rel, bytes);
  return run.files.path(rel);
};

const fetchFiles = async (run: JoinRun, started: LobbyStarted): Promise<JoinFile[]> => {
  const received = await fetchSlotFiles(run.link, started, [run.current().slotName], () => undefined);
  const files: JoinFile[] = [];
  for (const file of received) {
    const base = { name: file.name, size: file.size };
    files.push(file.bytes ? { ...base, saved: await save(run, file.name, file.bytes) } : { ...base, refused: file.refused ?? '' });
  }
  return files;
};

export { fetchFiles };
