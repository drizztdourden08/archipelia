/* @layer server @kind logic */
import type { EntryRow } from './games.type';

type Named = Pick<EntryRow, 'apworld' | 'game' | 'displayName' | 'source'>;

type Chosen = { apworld: string; kind: 'official' | 'index' };

const same = (a: string | undefined, b: string): boolean => (a ?? '').toLowerCase() === b.toLowerCase();

const unique = (entries: readonly Named[]): Named[] => entries.filter((entry, at) => entries.findIndex((other) => other.apworld === entry.apworld) === at);

const candidateLine = (entry: Named): string => `${entry.apworld} (${entry.displayName}, ${entry.source})`;

const catalogEntryOf = (entries: readonly Named[], word: string): Chosen => {
  const byId = unique(entries.filter((entry) => same(entry.apworld, word)));
  const found = byId.length > 0 ? byId : unique(entries.filter((entry) => same(entry.game, word) || same(entry.displayName, word)));
  if (found.length === 0) throw new Error(`${word} is not in the catalog. Look for it with games search.`);
  if (found.length > 1) throw new Error(`${word} matches more than one game. Use the id of one: ${found.map(candidateLine).join(', ')}.`);
  const [entry] = found as [Named];
  return { apworld: entry.apworld, kind: entry.source === 'official' ? 'official' : 'index' };
};

export { catalogEntryOf };
