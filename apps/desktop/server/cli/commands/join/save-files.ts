/* @layer server @kind logic */
import { access, mkdir, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import type { ReceivedFile } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { TEXT } from './join.constants';

type Saved = { slot: string; path: string; size: number };

const exists = (path: string): Promise<boolean> => access(path).then(() => true, () => false);

const pathOf = (out: string, file: ReceivedFile): string => {
  const name = basename(file.name);
  if (name === '' || name === '.' || name === '..') throw new Error(`${file.name}: ${TEXT.badName}`);
  return join(out, name);
};

const saveFiles = async (files: readonly ReceivedFile[], out: string, overwrite: boolean): Promise<Saved[]> => {
  const refused = files.find((file) => !file.bytes);
  if (refused) throw new Error(`${refused.name} was not received: ${refused.refused ?? 'no data'}`);
  const targets = files.map((file) => ({ file, path: pathOf(out, file) }));
  if (!overwrite) {
    for (const { path } of targets) if (await exists(path)) throw new Error(`${path} already exists. Add --yes to overwrite it.`);
  }
  await mkdir(out, { recursive: true });
  const saved: Saved[] = [];
  for (const { file, path } of targets) {
    await writeFile(path, file.bytes ?? new Uint8Array());
    saved.push({ slot: file.slot, path, size: file.size });
  }
  return saved;
};

export { saveFiles };
