/* @layer server @kind logic */
import { rm } from 'node:fs/promises';
import type { CliContext } from '../cli.type';
import { readRemotes } from './read-remotes';
import { writeRemotes } from './write-remotes';

const removeRemote = async (context: Pick<CliContext, 'env'>, name: string): Promise<boolean> => {
  const { [name]: gone, ...kept } = await readRemotes(context);
  if (!gone) return false;
  await writeRemotes(context, kept);
  await rm(gone.tokenFile, { force: true });
  return true;
};

export { removeRemote };
