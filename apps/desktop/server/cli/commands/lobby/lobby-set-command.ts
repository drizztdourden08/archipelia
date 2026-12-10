/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { needWords } from '../../lobby-ref/need-words';
import { resolveLobby } from '../../lobby-ref/resolve-lobby';
import { emitResult } from '../../output/emit-result';
import { withAdmin } from '../../target/with-admin';
import { parseLobbySet } from './parse-lobby-set';

const lobbySetCommand: CommandSpec = {
  group: 'lobby',
  name: 'set',
  usage: 'set <lobby> <key>=<value>...',
  summary: 'change lobby options: name, seats, admission (open, approval, invite), allowUnlisted, allowedGames (comma list), listed, maxSlots, room, spoiler (0 to 3), race, progressionBalancing, hintCost, releaseMode, collectMode, remainingMode, autoShutdownMinutes',
  flags: [],
  run: async (context) => {
    if (!needWords(context, 'lobby set <lobby> <key>=<value>...', 2)) return EXIT.usage;
    const [ref = '', ...pairs] = context.words;
    const params = parseLobbySet(pairs);
    return withAdmin(context, async (client) => {
      const { id } = await resolveLobby(client, ref);
      const lobby = (await client.call('lobby.update', { lobbyId: id, ...params })) as AdminLobby;
      return emitResult(context, lobby, () => context.out(`Updated lobby "${lobby.name}".`));
    });
  },
};

export { lobbySetCommand };
