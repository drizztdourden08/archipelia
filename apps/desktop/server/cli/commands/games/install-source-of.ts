/* @layer server @kind logic */
import { stat } from 'node:fs/promises';
import { APWORLD_EXTENSION } from './games.constants';
import type { InstallSource } from './games.type';

const isFile = (path: string): Promise<boolean> => stat(path).then((info) => info.isFile(), () => false);

const installSourceOf = async (word: string): Promise<InstallSource> => {
  if (await isFile(word)) return { kind: 'file', path: word };
  if (word.toLowerCase().endsWith(APWORLD_EXTENSION)) throw new Error(`There is no file ${word}.`);
  return { kind: 'id', id: word };
};

export { installSourceOf };
