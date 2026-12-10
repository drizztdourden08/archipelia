/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { Core } from '@archipelia/server';
import type { CommandContext } from '../cli.type';
import { withCore } from '../with-core';
import { isNoServer } from './is-no-server';
import { withAdmin } from './with-admin';

const adminFirst = async <T>(
  context: CommandContext, viaAdmin: (client: AdminClient) => Promise<T>, viaCore: (core: Core) => Promise<T>,
): Promise<T> => {
  try {
    return await withAdmin(context, viaAdmin);
  } catch (error) {
    if (context.flags.server !== undefined || !isNoServer(error)) throw error;
    context.err('No server answers on this machine, so this works on the data folder directly.');
    return withCore({ ...context, out: context.json ? () => undefined : context.out }, viaCore);
  }
};

export { adminFirst };
