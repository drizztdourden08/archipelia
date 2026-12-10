/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { EXIT } from '../cli.constants';
import type { CommandContext } from '../cli.type';
import { withAdmin } from '../target/with-admin';
import type { LobbyRef } from './lobby-ref.type';
import { needWords } from './need-words';
import { resolveLobby } from './resolve-lobby';

const runOnLobby = async (
  context: CommandContext, usage: string, count: number, work: (client: AdminClient, lobby: LobbyRef) => Promise<number>,
): Promise<number> => {
  if (!needWords(context, usage, count)) return EXIT.usage;
  return withAdmin(context, async (client) => work(client, await resolveLobby(client, context.words[0] ?? '')));
};

export { runOnLobby };
