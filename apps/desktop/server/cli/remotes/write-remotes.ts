/* @layer server @kind logic */
import { chmod, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { CliContext } from '../cli.type';
import { OWNER_ONLY, REMOTES_FILE } from './remotes.constants';
import type { RemoteBook } from './remotes.type';
import { remotesDir } from './remotes-dir';

const writeRemotes = async (context: Pick<CliContext, 'env'>, book: RemoteBook): Promise<void> => {
  const dir = remotesDir(context);
  await mkdir(dir, { recursive: true });
  const file = join(dir, REMOTES_FILE);
  await writeFile(file, `${JSON.stringify(book, null, 2)}\n`, { mode: OWNER_ONLY });
  await chmod(file, OWNER_ONLY);
};

export { writeRemotes };
