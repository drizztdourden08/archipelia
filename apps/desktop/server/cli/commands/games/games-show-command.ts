/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { needServer } from './need-server';
import { printGame } from './print-game';
import type { SearchResult, ShowResult } from './games.type';

const gamesShowCommand: CommandSpec = {
  group: 'games',
  name: 'show',
  usage: 'show <game>',
  summary: 'show one installed game, its options and its versions (needs a running server)',
  flags: [],
  run: async (context) => {
    const name = context.words.join(' ');
    if (!name) {
      context.err('Name the game: games show <game>. The names are in games list.');
      return EXIT.usage;
    }
    const { game, offered } = await needServer(context, 'games show', async (client) => {
      const shown = (await client.call('game.show', { game: name })) as ShowResult;
      const found = (await client.call('game.search', { text: shown.apworld }).catch(() => null)) as SearchResult | null;
      return { game: shown, offered: found?.entries.find((entry) => entry.apworld === shown.apworld) };
    });
    return emitResult(context, { ...game, versions: offered?.versions ?? [] }, () => printGame(context, game, offered));
  },
};

export { gamesShowCommand };
