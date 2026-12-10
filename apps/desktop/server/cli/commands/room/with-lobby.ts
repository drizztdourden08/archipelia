/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { EXIT } from '../../cli.constants';
import type { CommandContext } from '../../cli.type';
import type { LobbyRef } from '../../lobby-ref/lobby-ref.type';
import { resolveLobby } from '../../lobby-ref/resolve-lobby';
import { withAdmin } from '../../target/with-admin';

const withLobby = async (
  context: CommandContext, usage: string, work: (client: AdminClient, lobby: LobbyRef) => Promise<number>,
): Promise<number> => {
  const ref = context.words[0];
  if (!ref) {
    context.err(`Name the lobby: ${usage}`);
    return EXIT.usage;
  }
  return withAdmin(context, async (client) => work(client, await resolveLobby(client, ref)));
};

export { withLobby };
