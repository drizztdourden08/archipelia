/* @layer core @kind logic */
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { OWNER_ONLY } from '../listener/admin/admin.constants';

const writeOwnerOnly = async (path: string, text: string): Promise<void> => {
  await mkdir(dirname(path), { recursive: true });
  await rm(path, { force: true });
  await writeFile(path, text, { mode: OWNER_ONLY, flag: 'wx' });
};

export { writeOwnerOnly };
