/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { printTable } from '../../output/print-table';
import { withAdmin } from '../../target/with-admin';

const lobbyRow = (lobby: AdminLobby): string[] => [
  lobby.id, lobby.name, lobby.phase, lobby.options.admission, String(lobby.members.flatMap((member) => member.slots).length), lobby.code,
];

const lobbyListCommand: CommandSpec = {
  group: 'lobby',
  name: 'list',
  usage: 'list',
  summary: 'list the lobbies on the server',
  flags: [],
  run: (context) => withAdmin(context, async (client) => {
    const lobbies = (await client.call('lobby.list')) as AdminLobby[];
    return emitResult(context, lobbies, () => {
      if (lobbies.length === 0) context.out('There is no lobby yet. Make one with lobby create.');
      else printTable(context, ['ID', 'NAME', 'PHASE', 'ADMISSION', 'PLAYERS', 'INVITE'], lobbies.map(lobbyRow));
    });
  }),
};

export { lobbyListCommand };
