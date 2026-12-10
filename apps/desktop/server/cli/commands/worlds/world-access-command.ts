/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { fetchLobby } from '../../lobby-ref/fetch-lobby';
import { needWords } from '../../lobby-ref/need-words';
import { emitResult } from '../../output/emit-result';
import { withAdmin } from '../../target/with-admin';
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
    run: async (context) => {
      if (!needWords(context, `worlds ${name} <lobby> <game>`, 2)) return EXIT.usage;
      const game = context.words.slice(1).join(' ');
      return withAdmin(context, async (client) => {
        const lobby = await fetchLobby(client, context.words[0] ?? '');
        const result = await changeGameAccess(client, lobby, game, allowed);
        return emitResult(context, result, () => context.out(
          `${allowed ? 'Allowed' : 'Denied'} ${game} in "${lobby.name}". Unlisted worlds changed: ${result.consented}.`,
        ));
      });
    },
  };
};

export { worldAccessCommand };
