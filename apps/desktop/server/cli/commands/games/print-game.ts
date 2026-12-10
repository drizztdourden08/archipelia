/* @layer server @kind logic */
import type { CommandContext } from '../../cli.type';
import { printPairs } from '../../output/print-pairs';
import { printTable } from '../../output/print-table';
import { SHOWN_VERSIONS } from './games.constants';
import type { EntryRow, ShowResult } from './games.type';

const defaultText = (value: unknown): string => {
  if (value === undefined || value === null) return '';
  return typeof value === 'object' ? JSON.stringify(value) : String(value);
};

const printGame = (context: CommandContext, game: ShowResult, entry: EntryRow | undefined): void => {
  const shown = entry?.versions.slice(0, SHOWN_VERSIONS) ?? [];
  const offered = shown.length > 0 ? shown.join(', ') : 'none known';
  printPairs(context, [
    ['Game', game.game], ['Id', game.apworld], ['Installed', game.version], ['Offered', offered],
    ['Presets', game.presets.join(', ') || 'none'],
  ]);
  context.out('');
  printTable(context, ['OPTION', 'KIND', 'DEFAULT'], game.options.map((option) => [option.key, option.kind ?? '', defaultText(option.default)]));
};

export { printGame };
