/* @layer server @kind logic */
import type { Core } from '@archipelia/server';
import type { CatalogEntry } from '@archipelia/model';

const officialOf = (core: Core): Promise<CatalogEntry[]> => core.catalog.official().catch(() => []);

export { officialOf };
