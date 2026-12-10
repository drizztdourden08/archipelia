/* @layer server @kind logic */
import type { CommandContext } from '../cli.type';
import { localTarget } from './local-target';
import { remoteTarget } from './remote-target';
import type { AdminTarget } from './target.type';

const resolveTarget = (context: Pick<CommandContext, 'dataDir' | 'args' | 'env' | 'flags'>): Promise<AdminTarget> => {
  const name = context.flags.server;
  if (name === '') return Promise.reject(new Error('Name the remote after --server. List them with: archipelia-server remote list'));
  return name === undefined ? localTarget(context) : remoteTarget(context, name);
};

export { resolveTarget };
