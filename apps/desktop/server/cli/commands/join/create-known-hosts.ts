/* @layer server @kind logic */
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { KnownHosts } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { CliContext } from '../../cli.type';
import { OWNER_ONLY } from '../../remotes/remotes.constants';
import { remotesDir } from '../../remotes/remotes-dir';
import { KNOWN_HOSTS_FILE, TEXT } from './join.constants';
import type { Book } from './join.type';

const readBook = async (file: string): Promise<Book> => {
  const text = await readFile(file, 'utf8').catch(() => '');
  if (text === '') return {};
  try {
    const parsed: unknown = JSON.parse(text);
    return typeof parsed === 'object' && parsed !== null ? (parsed as Book) : {};
  } catch {
    throw new Error(`The known hosts file ${file} ${TEXT.knownHostsBroken}`);
  }
};

const createKnownHosts = (context: Pick<CliContext, 'env'>): KnownHosts => {
  const dir = remotesDir(context);
  const file = join(dir, KNOWN_HOSTS_FILE);
  return {
    find: async (target) => (await readBook(file))[`${target.host}:${target.port}`],
    trust: async (host, port, sha256) => {
      const book = await readBook(file);
      await mkdir(dir, { recursive: true });
      await writeFile(file, `${JSON.stringify({ ...book, [`${host}:${port}`]: sha256 }, null, 2)}\n`, { mode: OWNER_ONLY });
      await chmod(file, OWNER_ONLY);
    },
  };
};

export { createKnownHosts };
