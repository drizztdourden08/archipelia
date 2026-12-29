/* @layer core @kind logic */
import type { TableState } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { keeperOf } from './keeper-of';
import type { KeptTable } from './table.type';

const tableState = (lobby: Lobby, table: KeptTable): TableState => {
  const keeper = keeperOf(lobby, table);
  return { type: 'table.state', ...(keeper === undefined ? {} : { keeper }), kinds: table.kinds, count: table.entries.length };
};

export { tableState };
