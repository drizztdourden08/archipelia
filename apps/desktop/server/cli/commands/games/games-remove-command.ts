/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { adminFirst } from '../../target/admin-first';
import { gameRowOf } from './game-row-of';
import type { GameRow } from './games.type';

const apworldOf = (rows: readonly GameRow[], name: string): string => {
  const found = rows.find((row) => row.game === name || row.apworld === name);
  if (!found) throw new Error(`${name} is not installed. The names are in games list.`);
  return found.apworld;
};

const gamesRemoveCommand: CommandSpec = {
  group: 'games',
  name: 'remove',
  usage: 'remove <game>',
  summary: 'delete an installed game',
  flags: [],
  run: async (context) => {
    const name = context.words.join(' ');
    if (!name) {
      context.err('Name the game: games remove <game>. The names are in games list.');
      return EXIT.usage;
    }
    const apworld = await adminFirst(
      context,
      async (client) => {
        const id = apworldOf((await client.call('game.list')) as GameRow[], name);
        await client.call('game.remove', { apworld: id });
        return id;
      },
      async (core) => {
        const id = apworldOf((await core.installed()).map(gameRowOf), name);
        await core.catalog.remove(id);
        return id;
      },
    );
    return emitResult(context, { apworld }, () => context.out(`${name} is removed.`));
  },
};

export { gamesRemoveCommand };
