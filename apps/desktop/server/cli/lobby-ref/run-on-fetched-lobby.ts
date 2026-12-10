/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { EXIT } from '../cli.constants';
import type { CommandContext } from '../cli.type';
import { withAdmin } from '../target/with-admin';
import { fetchLobby } from './fetch-lobby';
import { needWords } from './need-words';

const runOnFetchedLobby = async (
  context: CommandContext, usage: string, count: number, work: (client: AdminClient, lobby: AdminLobby) => number | Promise<number>,
): Promise<number> => {
  if (!needWords(context, usage, count)) return EXIT.usage;
  return withAdmin(context, async (client) => work(client, await fetchLobby(client, context.words[0] ?? '')));
};

export { runOnFetchedLobby };
