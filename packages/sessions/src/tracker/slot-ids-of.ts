/* @layer core @kind logic */
import { isRecord } from '@archipelia/model';
import type { TrackerSlotIds } from '@archipelia/model';

const isId = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value);

const entryOf = (value: unknown): TrackerSlotIds | null =>
  (isRecord(value) && isId(value.slot) && Array.isArray(value.ids) ? { slot: value.slot, ids: value.ids.filter(isId) } : null);

const slotIdsOf = (value: unknown): TrackerSlotIds[] =>
  (Array.isArray(value) ? value.map(entryOf).filter((entry): entry is TrackerSlotIds => entry !== null) : []);

export { slotIdsOf };
