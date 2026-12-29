/* @layer core @kind logic */
import type { EventRow } from '@drizztdourden08/archipelia-lobby-protocol';
import { EVENT_TABLE_MAX_BYTES, EVENTS_MAX } from '@drizztdourden08/archipelia-lobby-protocol';
import { DEFAULT_KINDS } from './table.constants';
import type { KeptTable } from './table.type';

const createEventTables = () => {
  const tables = new Map<string, KeptTable>();

  const tableOf = (lobbyId: string): KeptTable => {
    const found = tables.get(lobbyId);
    if (found) return found;
    const fresh: KeptTable = { keeper: null, kinds: [...DEFAULT_KINDS], entries: [], bytes: 0 };
    tables.set(lobbyId, fresh);
    return fresh;
  };

  const append = (lobbyId: string, row: Omit<EventRow, 'number'>, size: number): EventRow | null => {
    const table = tableOf(lobbyId);
    if (table.entries.length >= EVENTS_MAX || table.bytes + size > EVENT_TABLE_MAX_BYTES) return null;
    const entry: EventRow = { number: table.entries.length + 1, ...row };
    table.entries.push(entry);
    table.bytes += size;
    return entry;
  };

  const keep = (lobbyId: string, keeper: string | null, kinds: string[]): void => {
    Object.assign(tableOf(lobbyId), { keeper, kinds });
  };

  const forget = (lobbyId: string): void => {
    tables.delete(lobbyId);
  };

  return { tableOf, append, keep, forget };
};

export { createEventTables };
