/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { fetchLobby } from '../../lobby-ref/fetch-lobby';
import { needWords } from '../../lobby-ref/need-words';
import { emitResult } from '../../output/emit-result';
import { printPairs } from '../../output/print-pairs';
import { withAdmin } from '../../target/with-admin';

const lobbyInviteCommand: CommandSpec = {
  group: 'lobby',
  name: 'invite',
  usage: 'invite <lobby>',
  summary: 'print the invite code and join token of a lobby',
  flags: [],
  run: async (context) => {
    if (!needWords(context, 'lobby invite <lobby>', 1)) return EXIT.usage;
    return withAdmin(context, async (client) => {
      const lobby = await fetchLobby(client, context.words[0] ?? '');
      const invite = { code: lobby.code, joinToken: lobby.joinToken ?? null };
      return emitResult(context, invite, () => printPairs(context, [['code', invite.code], ['join token', invite.joinToken ?? 'none']]));
    });
  },
};

export { lobbyInviteCommand };
