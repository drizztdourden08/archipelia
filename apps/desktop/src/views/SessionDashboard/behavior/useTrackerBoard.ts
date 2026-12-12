/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { countRows, filterRows, playerRows, searchRows } from '@archipelia/sessions/tracker';
import type { TrackerSlotIds } from '@archipelia/model';
import { trackerFiltersOf } from './tracker-filters-of';
import { trackerPlayersOf } from './tracker-players-of';
import { trackerSectionsOf } from './tracker-sections-of';
import { trackerTabIn } from './tracker-tab-in';
import { useTrackerRows } from './useTrackerRows';
import { useTrackerState } from './useTrackerState';

const useTrackerBoard = (sessionId: string, checked: readonly TrackerSlotIds[]) => {
  const state = useTrackerState();
  const { table, failed, retry, rows, withReach } = useTrackerRows(sessionId, checked);
  const players = useMemo(() => (table ? trackerPlayersOf(table, rows, withReach) : []), [table, rows, withReach]);
  const player = players.some(({ key }) => key === state.player) ? state.player : '';
  const mine = useMemo(() => playerRows(rows, player === '' ? null : Number(player)), [rows, player]);
  const tab = trackerTabIn(state.tab, withReach);
  const filters = useMemo(() => trackerFiltersOf(countRows(mine), withReach), [mine, withReach]);
  const shown = useMemo(() => searchRows(filterRows(mine, tab), state.query), [mine, tab, state.query]);
  const sections = useMemo(() => trackerSectionsOf(mine, shown, state.by, withReach), [mine, shown, state.by, withReach]);
  const logic = table?.logic === 'ready' && !withReach ? 'pending' : table?.logic;
  return { state, logic, table, failed, retry, tab, player, players, filters, sections };
};

export { useTrackerBoard };
