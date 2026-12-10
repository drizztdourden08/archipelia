/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { CommandContext } from '../../cli.type';
import { isNoServer } from '../../target/is-no-server';
import { withAdmin } from '../../target/with-admin';

const needServer = async <T>(context: CommandContext, what: string, work: (client: AdminClient) => Promise<T>): Promise<T> => {
  try {
    return await withAdmin(context, work);
  } catch (error) {
    if (!isNoServer(error)) throw error;
    throw new Error(`"${what}" needs a running server. ${(error as Error).message}`, { cause: error });
  }
};

export { needServer };
