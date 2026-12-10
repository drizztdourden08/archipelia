/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { runOnLobby } from '../../lobby-ref/run-on-lobby';
import { emitResult } from '../../output/emit-result';
import type { LobbyAction } from './lobby-action.type';

const lobbyActionCommand = (action: LobbyAction): CommandSpec => ({
  group: 'lobby',
  name: action.name,
  usage: `${action.name} <lobby>`,
  summary: action.summary,
  flags: [],
  run: (context) => {
    if (action.confirm && !('yes' in context.flags)) {
      context.err(`This ${action.confirm}. Add --yes to go on.`);
      return Promise.resolve(EXIT.failed);
    }
    return runOnLobby(context, `lobby ${action.name} <lobby>`, 1, async (client, { id, name }) => {
      const lobby = (await client.call(action.call, { lobbyId: id })) as AdminLobby;
      return emitResult(context, lobby, () => context.out(action.done(name, lobby)));
    });
  },
});

export { lobbyActionCommand };
