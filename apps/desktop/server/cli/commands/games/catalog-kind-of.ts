/* @layer server @kind logic */
import type { EntryRow } from './games.type';

const catalogKindOf = (entries: readonly Pick<EntryRow, 'apworld' | 'source'>[], id: string): 'official' | 'index' => {
  const entry = entries.find((candidate) => candidate.apworld === id);
  if (!entry) throw new Error(`${id} is not in the catalog. Look for it with games search.`);
  return entry.source === 'official' ? 'official' : 'index';
};

export { catalogKindOf };
