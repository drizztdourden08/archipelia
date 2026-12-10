/* @layer core @kind logic */
import type { CatalogEntry } from '@archipelia/model';

const gameMatches = (entry: CatalogEntry, text: string): boolean => {
  const needle = text.trim().toLowerCase();
  if (needle === '') return true;
  return [entry.apworld, entry.game, entry.displayName, ...entry.tags].some((field) => field.toLowerCase().includes(needle));
};

export { gameMatches };
