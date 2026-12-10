/* @layer core @kind logic */
import type { CatalogEntry } from '@archipelia/model';

const entrySummary = ({ apworld, game, displayName, source, stability, tags, versions, unavailable }: CatalogEntry) => ({
  apworld, game, displayName, source, stability, tags, versions: versions.map((entry) => entry.version),
  ...(unavailable ? { unavailable } : {}),
});

export { entrySummary };
