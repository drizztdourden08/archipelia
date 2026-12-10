/* @layer core @kind logic */
import type { DataFiles, Lobby } from '@archipelia/model';
import { CHUNK_MAX } from './output.constants';
import type { ChunkRange } from './output.type';
import { outputTargets } from './output-targets';

const readChunk = async (files: DataFiles, lobby: Lobby, range: ChunkRange) => {
  const { name, offset, length } = range;
  const target = (await outputTargets(files, lobby)).find((candidate) => candidate.name === name);
  const bytes = target ? await target.bytes() : null;
  if (!bytes) throw new Error(`the lobby has no output named ${name}`);
  const part = bytes.subarray(offset, offset + Math.min(length, CHUNK_MAX));
  return { data: Buffer.from(part).toString('base64'), offset, size: bytes.length, done: offset + part.length >= bytes.length };
};

export { readChunk };
