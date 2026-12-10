/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { needWords } from '../../lobby-ref/need-words';
import { resolveLobby } from '../../lobby-ref/resolve-lobby';
import { emitResult } from '../../output/emit-result';
import { withAdmin } from '../../target/with-admin';

const playersRemoveCommand: CommandSpec = {
  group: 'players',
  name: 'remove',
  usage: 'remove <lobby> <slot>',
  summary: 'remove a host slot from a lobby',
  flags: [],
  run: async (context) => {
    if (!needWords(context, 'players remove <lobby> <slot>', 2)) return EXIT.usage;
    const [ref = '', slot = ''] = context.words;
    return withAdmin(context, async (client) => {
      const { id } = await resolveLobby(client, ref);
      const lobby = (await client.call('host.slot.remove', { lobbyId: id, name: slot })) as AdminLobby;
      return emitResult(context, lobby, () => context.out(`Removed slot ${slot} from "${lobby.name}".`));
    });
  },
};

export { playersRemoveCommand };
