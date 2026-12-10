/* @layer server @kind logic */
import type { CommandContext, CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { printTable } from '../../output/print-table';
import { adminFirst } from '../../target/admin-first';
import { availableRows } from './available-rows';
import { officialOf } from './core-entries-of';
import { gameRowOf } from './game-row-of';
import type { AvailableRow, GameRow, SearchResult } from './games.type';

const rowsOf = (context: CommandContext): Promise<GameRow[] | AvailableRow[]> => {
  const available = context.flags.available !== undefined;
  return adminFirst<GameRow[] | AvailableRow[]>(
    context,
    async (client) => {
      const rows = (await client.call('game.list')) as GameRow[];
      if (!available) return rows;
      return availableRows(rows, ((await client.call('game.search')) as SearchResult).entries);
    },
    async (core) => {
      const rows = (await core.installed()).map(gameRowOf);
      return available ? availableRows(rows, await officialOf(core)) : rows;
    },
  );
};

const gamesListCommand: CommandSpec = {
  group: 'games',
  name: 'list',
  usage: 'list [--available]',
  summary: 'show the installed games',
  flags: [{ name: 'available', summary: 'also list the official games that are not installed yet' }],
  run: async (context) => {
    const rows = await rowsOf(context);
    return emitResult(context, rows, () => {
      if (rows.length === 0) context.out('No game is installed. Add one with games install.');
      else if (context.flags.available === undefined) printTable(context, ['GAME', 'APWORLD', 'VERSION', 'SOURCE'], rows.map((row) => [row.game, row.apworld, row.version, row.source]));
      else printTable(context, ['GAME', 'APWORLD', 'VERSION', 'SOURCE', 'INSTALLED'], (rows as AvailableRow[]).map((row) => [row.game, row.apworld, row.version, row.source, row.installed ? 'yes' : 'no']));
    });
  },
};

export { gamesListCommand };
