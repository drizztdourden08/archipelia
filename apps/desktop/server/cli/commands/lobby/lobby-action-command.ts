/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { needWords } from '../../lobby-ref/need-words';
import { resolveLobby } from '../../lobby-ref/resolve-lobby';
import { emitResult } from '../../output/emit-result';
import { withAdmin } from '../../target/with-admin';
import type { LobbyAction } from './lobby-action.type';

const lobbyActionCommand = (action: LobbyAction): CommandSpec => ({
  group: 'lobby',
  name: action.name,
  usage: `${action.name} <lobby>`,
  summary: action.summary,
  flags: [],
  run: async (context) => {
    if (!needWords(context, `lobby ${action.name} <lobby>`, 1)) return EXIT.usage;
    if (action.confirm && !('yes' in context.flags)) {
      context.err(`This ${action.confirm}. Add --yes to go on.`);
      return EXIT.failed;
    }
    return withAdmin(context, async (client) => {
      const { id, name } = await resolveLobby(client, context.words[0] ?? '');
      const lobby = (await client.call(action.call, { lobbyId: id })) as AdminLobby;
      return emitResult(context, lobby, () => context.out(action.done(name, lobby)));
    });
  },
});

export { lobbyActionCommand };
