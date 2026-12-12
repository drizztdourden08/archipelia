/* @layer core @kind logic */
import { isRecord } from '@archipelia/model';
import type { TrackerMessage } from './tracker.type';
import { TRACKER_MARK } from './tracker-script.constants';

const isMessage = (value: unknown): value is TrackerMessage => {
  if (!isRecord(value)) return false;
  if (value.type === 'table') return isRecord(value.table) && Array.isArray(value.table.locations) && Array.isArray(value.table.slots);
  if (value.type === 'reach') return typeof value.id === 'number' && Array.isArray(value.reach);
  return value.type === 'error' && typeof value.detail === 'string';
};

const trackerMessageOf = (line: string): TrackerMessage | null => {
  if (!line.startsWith(TRACKER_MARK)) return null;
  try {
    const value: unknown = JSON.parse(line.slice(TRACKER_MARK.length));
    return isMessage(value) ? value : null;
  } catch {
    return null;
  }
};

export { trackerMessageOf };
