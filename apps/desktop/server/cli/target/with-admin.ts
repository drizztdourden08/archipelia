/* @layer server @kind logic */
import { connectAdmin } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { CommandContext } from '../cli.type';
import { connectionProblem } from './connection-problem';
import { resolveTarget } from './resolve-target';

const withAdmin = async <T>(
  context: Pick<CommandContext, 'dataDir' | 'args' | 'env' | 'flags'>, work: (client: AdminClient) => Promise<T>,
): Promise<T> => {
  const target = await resolveTarget(context);
  let client: AdminClient;
  try {
    client = await connectAdmin({ url: target.url, token: target.token, ...(target.pin === undefined ? {} : { pin: target.pin }) });
  } catch (error) {
    throw connectionProblem(error, target);
  }
  try {
    return await work(client);
  } finally {
    client.close();
  }
};

export { withAdmin };
