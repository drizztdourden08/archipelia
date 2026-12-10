/* @layer server @kind logic */
import type { Core } from '@archipelia/server';
import type { CatalogEntry } from '@archipelia/model';
import { officialOf } from './official-of';

const coreEntriesOf = async (core: Core, refresh: boolean): Promise<CatalogEntry[]> => [...(await officialOf(core)), ...(await core.catalog.read(refresh)).entries];

export { coreEntriesOf };
