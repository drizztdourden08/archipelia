/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { fetchLobby } from '../../lobby-ref/fetch-lobby';
import { needWords } from '../../lobby-ref/need-words';
import { emitResult } from '../../output/emit-result';
import { withAdmin } from '../../target/with-admin';
import { printLobby } from './print-lobby';

const lobbyShowCommand: CommandSpec = {
  group: 'lobby',
  name: 'show',
  usage: 'show <lobby>',
  summary: 'show a lobby: phase, options, members, slots and the invite',
  flags: [],
  run: async (context) => {
    if (!needWords(context, 'lobby show <lobby>', 1)) return EXIT.usage;
    return withAdmin(context, async (client) => {
      const lobby = await fetchLobby(client, context.words[0] ?? '');
      return emitResult(context, lobby, () => printLobby(context, lobby));
    });
  },
};

export { lobbyShowCommand };
