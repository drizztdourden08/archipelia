/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { CommandSpec } from '../../cli.type';
import { runOnLobby } from '../../lobby-ref/run-on-lobby';
import { emitResult } from '../../output/emit-result';
import { parseLobbySet } from './parse-lobby-set';

const lobbySetCommand: CommandSpec = {
  group: 'lobby',
  name: 'set',
  usage: 'set <lobby> <key>=<value>...',
  summary: 'change lobby options: name, seats, admission (open, approval, invite), allowUnlisted, allowedGames (comma list), listed, maxSlots, room, spoiler (0 to 3), race, progressionBalancing, hintCost, releaseMode, collectMode, remainingMode, autoShutdownMinutes',
  flags: [],
  run: (context) => runOnLobby(context, 'lobby set <lobby> <key>=<value>...', 2, async (client, { id }) => {
    const params = parseLobbySet(context.words.slice(1));
    const lobby = (await client.call('lobby.update', { lobbyId: id, ...params })) as AdminLobby;
    return emitResult(context, lobby, () => context.out(`Updated lobby "${lobby.name}".`));
  }),
};

export { lobbySetCommand };
