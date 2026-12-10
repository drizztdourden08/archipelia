/* @layer server @kind logic */
import { homedir } from 'node:os';
import { join } from 'node:path';
import type { CliContext } from '../cli.type';
import { REMOTES_FOLDER } from './remotes.constants';

const remotesDir = ({ env }: Pick<CliContext, 'env'>): string => {
  const base = env.XDG_CONFIG_HOME ? env.XDG_CONFIG_HOME : join(env.HOME ?? homedir(), '.config');
  return join(base, REMOTES_FOLDER);
};

export { remotesDir };
