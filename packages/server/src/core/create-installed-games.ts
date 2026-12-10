/* @layer core @kind logic */
import { readOptionsSchema } from '@archipelia/engine';
import type { EngineRuntime } from '@archipelia/model';

type InstalledGamesDeps = { runtime: () => Promise<EngineRuntime>; installed: () => Promise<string[]> };

const createInstalledGames = ({ runtime, installed }: InstalledGamesDeps) => {
  const cache = new Map<string, Promise<string[]>>();
  const engineGames = (engine: EngineRuntime) => {
    const key = `${engine.id}:${engine.apCommit}`;
    const known = cache.get(key);
    if (known) return known;
    const read = readOptionsSchema(engine).then((dump) => Object.keys(dump.schemas));
    cache.set(key, read);
    read.catch(() => cache.delete(key));
    return read;
  };
  return async (): Promise<string[] | undefined> => {
    try {
      const [built, own] = await Promise.all([runtime().then(engineGames), installed()]);
      return [...built, ...own];
    } catch {
      return undefined;
    }
  };
};

export { createInstalledGames };
