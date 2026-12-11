/* @layer server @kind logic */
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { CliContext } from '../../cli.type';
import { OWNER_ONLY } from '../../remotes/remotes.constants';
import { remotesDir } from '../../remotes/remotes-dir';
import { RESUME_TOKENS_FILE } from './join.constants';
import type { Book, ResumeTokens } from './join.type';

const readBook = async (file: string): Promise<Book> => {
  const text = await readFile(file, 'utf8').catch(() => '');
  try {
    const parsed: unknown = text === '' ? {} : JSON.parse(text);
    return typeof parsed === 'object' && parsed !== null ? (parsed as Book) : {};
  } catch {
    return {};
  }
};

const createResumeTokens = (context: Pick<CliContext, 'env'>): ResumeTokens => {
  const dir = remotesDir(context);
  const file = join(dir, RESUME_TOKENS_FILE);
  const write = async (book: Book) => {
    await mkdir(dir, { recursive: true });
    await writeFile(file, `${JSON.stringify(book, null, 2)}\n`, { mode: OWNER_ONLY });
    await chmod(file, OWNER_ONLY);
  };
  return {
    find: async (key) => (await readBook(file))[key],
    save: async (key, token) => write({ ...(await readBook(file)), [key]: token }),
    forget: async (key) => {
      const { [key]: gone, ...rest } = await readBook(file);
      if (gone !== undefined) await write(rest);
    },
  };
};

export { createResumeTokens };
