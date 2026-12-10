/* @layer server @kind logic */
import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { readApworld } from '@drizztdourden08/archipelia-client-kit';
import { sha256Hex } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { TEXT } from './join.constants';
import type { WorldEntry, YamlEntry } from './join.type';

const readWorld = async (path: string): Promise<WorldEntry> => {
  const bytes = new Uint8Array(await readFile(path));
  try {
    const { module, manifest } = readApworld(bytes);
    return { path, game: manifest.game, module, worldVersion: manifest.worldVersion, sha256: sha256Hex(bytes), bytes };
  } catch (error) {
    throw new Error(`${basename(path)} is not a valid apworld. ${error instanceof Error ? error.message : String(error)}`, { cause: error });
  }
};

const readWorlds = async (paths: readonly string[], yamls: readonly YamlEntry[]): Promise<WorldEntry[]> => {
  const worlds: WorldEntry[] = [];
  for (const path of paths) {
    const world = await readWorld(path);
    if (!yamls.some((yaml) => yaml.game === world.game)) throw new Error(`${basename(path)} (${world.game}) ${TEXT.unusedWorld}`);
    worlds.push(world);
  }
  return worlds;
};

export { readWorlds };
