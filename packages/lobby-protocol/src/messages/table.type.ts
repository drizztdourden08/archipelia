/* @layer protocol @kind types */

type EventBody = null | boolean | number | string | EventBody[] | { [key: string]: EventBody };

type EventAppend = { type: 'event.append'; seq?: number; kind: string; body: EventBody };

type TableKeeper = { type: 'table.keeper'; seq?: number; keeper?: string; kinds: string[] };

type EventRow = { number: number; from: string; at: number; kind: string; body: EventBody };

type EventEntry = EventRow & { type: 'event.entry' };

type EventTable = { type: 'event.table'; entries: EventRow[]; done: boolean };

type TableState = { type: 'table.state'; keeper?: string; kinds: string[]; count: number };

type RelaySend = { type: 'relay.send'; seq?: number; to?: string; data: string };

type RelayMessage = Omit<RelaySend, 'type' | 'seq'> & { type: 'relay.message'; from: string };

export type { EventAppend, EventBody, EventEntry, EventRow, EventTable, RelayMessage, RelaySend, TableKeeper, TableState };
