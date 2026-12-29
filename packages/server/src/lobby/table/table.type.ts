/* @layer core @kind types */
import type { EventAppend, EventRow, TableKeeper } from '@drizztdourden08/archipelia-lobby-protocol';
import type { createEventTables } from './create-event-tables';

type TableRequest = EventAppend | TableKeeper;

type KeptTable = { keeper: string | null; kinds: string[]; entries: EventRow[]; bytes: number };

type EventTables = ReturnType<typeof createEventTables>;

export type { EventTables, KeptTable, TableRequest };
