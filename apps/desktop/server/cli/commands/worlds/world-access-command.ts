/* @layer server @kind logic */
import type { CommandSpec } from '../../cli.type';
import { runOnFetchedLobby } from '../../lobby-ref/run-on-fetched-lobby';
import { emitResult } from '../../output/emit-result';
import { changeGameAccess } from './change-game-access';

const worldAccessCommand = (allowed: boolean): CommandSpec => {
  const name = allowed ? 'allow' : 'deny';
  return {
    group: 'worlds',
    name,
    usage: `${name} <lobby> <game>`,
    summary: allowed
      ? 'allow a game in the lobby and its unlisted worlds to run'
      : 'take a game off the allowed list and refuse its unlisted worlds',
    flags: [],
    run: (context) => runOnFetchedLobby(context, `worlds ${name} <lobby> <game>`, 2, async (client, lobby) => {
      const game = context.words.slice(1).join(' ');
      const result = await changeGameAccess(client, lobby, game, allowed);
      return emitResult(context, result, () => context.out(
        `${allowed ? 'Allowed' : 'Denied'} ${game} in "${lobby.name}". Unlisted worlds changed: ${result.consented}.`,
      ));
    }),
  };
};

export { worldAccessCommand };
