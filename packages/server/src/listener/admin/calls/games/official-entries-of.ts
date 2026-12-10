/* @layer core @kind logic */
import type { CatalogEntry } from '@archipelia/model';
import type { AdminDeps } from '../../../listener.type';

const officialEntriesOf = async ({ tools }: AdminDeps): Promise<CatalogEntry[]> => {
  try {
    return (await tools.catalog.official?.()) ?? [];
  } catch {
    return [];
  }
};

export { officialEntriesOf };
