/* @layer server @kind logic */
import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { checkSlotName } from '@drizztdourden08/archipelia-client-kit';
import { sha256Hex } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { parseAllDocuments } from 'yaml';
import type { YamlEntry } from './join.type';

const isMap = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);

const gameOf = (value: unknown): string => {
  if (typeof value === 'string') return value;
  const keys = isMap(value) ? Object.keys(value) : [];
  return keys.length === 1 ? (keys[0] ?? '') : '';
};

const readYaml = async (path: string): Promise<YamlEntry> => {
  const problem = (text: string) => new Error(`${basename(path)} ${text}`);
  const bytes = new Uint8Array(await readFile(path));
  const documents = parseAllDocuments(new TextDecoder().decode(bytes));
  const [document] = documents;
  if (!document) throw problem('is empty.');
  if (documents.length > 1) throw problem('holds more than one player. Send one file per player.');
  const [error] = document.errors;
  if (error) throw problem(`cannot be read: ${error.message}`);
  const value: unknown = document.toJS();
  if (!isMap(value)) throw problem('is not a player file.');
  const name = typeof value.name === 'string' ? value.name : '';
  const [issue] = checkSlotName(name);
  if (issue) throw problem(`has a bad player name. ${issue.message}`);
  const game = gameOf(value.game);
  if (game === '') throw problem('names no game. Set "game" to one game.');
  return { path, name, game, sha256: sha256Hex(bytes), bytes };
};

export { readYaml };
