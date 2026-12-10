/* @layer core @kind logic */
import type { DataFiles, Lobby } from '@archipelia/model';
import type { OutputEntry } from './output.type';
import { outputTargets } from './output-targets';

const listOutputs = async (files: DataFiles, lobby: Lobby): Promise<{ files: OutputEntry[] }> => {
  const targets = await outputTargets(files, lobby);
  const entries = await Promise.all(targets.map(async (target): Promise<OutputEntry | null> => {
    const size = target.size ?? (await target.bytes())?.length;
    if (size === undefined) return null;
    return { name: target.name, kind: target.kind, size, ...(target.slot ? { slot: target.slot } : {}) };
  }));
  return { files: entries.filter((entry): entry is OutputEntry => entry !== null) };
};

export { listOutputs };
