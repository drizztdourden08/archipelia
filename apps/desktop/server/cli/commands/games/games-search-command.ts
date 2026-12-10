/* @layer server @kind logic */
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { printTable } from '../../output/print-table';
import { needServer } from './need-server';
import type { SearchResult } from './games.type';

const gamesSearchCommand: CommandSpec = {
  group: 'games',
  name: 'search',
  usage: 'search [text] [--refresh]',
  summary: 'search the catalog of games on offer (needs a running server)',
  flags: [{ name: 'refresh', summary: 'read the catalog again instead of using the saved copy' }],
  run: async (context) => {
    const text = context.words.join(' ');
    const refresh = context.flags.refresh !== undefined;
    const result = await needServer(context, 'games search', async (client) => (await client.call('game.search', { ...(text ? { text } : {}), refresh })) as SearchResult);
    return emitResult(context, result, () => {
      if (result.entries.length === 0) context.out('No game matches.');
      else printTable(context, ['ID', 'GAME', 'SOURCE', 'STABILITY', 'LATEST'], result.entries.map((entry) => [entry.apworld, entry.displayName, entry.source, entry.stability, entry.versions[0] ?? '']));
    });
  },
};

export { gamesSearchCommand };
