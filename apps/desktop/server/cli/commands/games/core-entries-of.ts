/* @layer server @kind logic */
import type { Core } from '@archipelia/server';
import type { CatalogEntry } from '@archipelia/model';

const officialOf = (core: Core): Promise<CatalogEntry[]> => core.catalog.official().catch(() => []);

const coreEntriesOf = async (core: Core, refresh: boolean): Promise<CatalogEntry[]> => [...(await officialOf(core)), ...(await core.catalog.read(refresh)).entries];

export { coreEntriesOf, officialOf };
