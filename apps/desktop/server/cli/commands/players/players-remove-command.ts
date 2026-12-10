/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { CommandSpec } from '../../cli.type';
import { runOnLobby } from '../../lobby-ref/run-on-lobby';
import { emitResult } from '../../output/emit-result';

const playersRemoveCommand: CommandSpec = {
  group: 'players',
  name: 'remove',
  usage: 'remove <lobby> <slot>',
  summary: 'remove a host slot from a lobby',
  flags: [],
  run: (context) => runOnLobby(context, 'players remove <lobby> <slot>', 2, async (client, { id }) => {
    const slot = context.words[1] ?? '';
    const lobby = (await client.call('host.slot.remove', { lobbyId: id, name: slot })) as AdminLobby;
    return emitResult(context, lobby, () => context.out(`Removed slot ${slot} from "${lobby.name}".`));
  }),
};

export { playersRemoveCommand };
