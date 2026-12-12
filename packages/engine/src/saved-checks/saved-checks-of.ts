/* @layer core @kind logic */
import { isRecord } from '@archipelia/model';
import type { SavedChecks } from '@archipelia/model';
import { SAVED_CHECKS_MARK } from './saved-checks-script.constants';

const isSaved = (value: unknown): value is SavedChecks =>
  isRecord(value) && typeof value.team === 'number' && typeof value.slot === 'number' && Array.isArray(value.ids);

const savedChecksOf = (lines: readonly string[]): SavedChecks[] | undefined => {
  const line = lines.find((entry) => entry.startsWith(SAVED_CHECKS_MARK));
  if (!line) return undefined;
  const rows = JSON.parse(line.slice(SAVED_CHECKS_MARK.length)) as unknown;
  return Array.isArray(rows) ? rows.filter(isSaved) : undefined;
};

export { savedChecksOf };
