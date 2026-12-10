/* @layer server @kind logic */
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { printTable } from '../../output/print-table';
import { adminFirst } from '../../target/admin-first';
import { gameRowOf } from './game-row-of';
import type { GameRow } from './games.type';

const gamesListCommand: CommandSpec = {
  group: 'games',
  name: 'list',
  usage: 'list',
  summary: 'show the installed games',
  flags: [],
  run: async (context) => {
    const rows = await adminFirst<GameRow[]>(
      context,
      async (client) => (await client.call('game.list')) as GameRow[],
      async (core) => (await core.installed()).map(gameRowOf),
    );
    return emitResult(context, rows, () => {
      if (rows.length === 0) context.out('No game is installed. Add one with games install.');
      else printTable(context, ['GAME', 'APWORLD', 'VERSION', 'SOURCE'], rows.map((row) => [row.game, row.apworld, row.version, row.source]));
    });
  },
};

export { gamesListCommand };
