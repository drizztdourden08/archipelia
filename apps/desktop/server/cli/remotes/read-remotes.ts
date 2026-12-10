/* @layer server @kind logic */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { CliContext } from '../cli.type';
import { REMOTES_FILE } from './remotes.constants';
import type { RemoteBook } from './remotes.type';
import { remotesDir } from './remotes-dir';

const readRemotes = async (context: Pick<CliContext, 'env'>): Promise<RemoteBook> => {
  const file = join(remotesDir(context), REMOTES_FILE);
  let text = '';
  try {
    text = await readFile(file, 'utf8');
  } catch {
    return {};
  }
  try {
    const parsed: unknown = JSON.parse(text);
    return typeof parsed === 'object' && parsed !== null ? (parsed as RemoteBook) : {};
  } catch {
    throw new Error(`The saved remotes file ${file} is not valid JSON. Fix it or delete it.`);
  }
};

export { readRemotes };
