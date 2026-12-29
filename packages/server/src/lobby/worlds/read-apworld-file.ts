/* @layer core @kind logic */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { apRoot } from '@archipelia/engine';
import type { EngineRuntime } from '@archipelia/model';
import { APWORLD_LIMITS, unzipCapped } from '@archipelia/model/zip';

const zipped = async (path: string, name: string): Promise<Uint8Array | null> => {
  try {
    return unzipCapped(await readFile(path), APWORLD_LIMITS, (entry) => entry.name === name).files[name] ?? null;
  } catch {
    return null;
  }
};

const readApworldFile = (runtime: () => Promise<EngineRuntime>) => async (folder: string, file: string): Promise<Uint8Array | null> => {
  const root = await runtime().then(apRoot, () => null);
  if (root === null) return null;
  const unpacked = await readFile(join(root, 'worlds', folder, file)).catch(() => null);
  return unpacked ?? zipped(join(root, 'custom_worlds', `${folder}.apworld`), `${folder}/${file}`);
};

export { readApworldFile };
