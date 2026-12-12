/* @layer renderer-app @kind hook */
import { useCallback, useState } from 'react';
import { useWidgetState } from '@drizztdourden08/brock-react';
import type { CheckView } from '@archipelia/design';
import type { TrackerFilter, TrackerGroupBy } from '@archipelia/sessions/tracker';
import { NO_FOLDED, NONE } from './tracker-board.constants';
import type { TrackerBoardState } from './tracker-board.type';

const useTrackerState = (): TrackerBoardState => {
  const [tab, setTab] = useWidgetState<TrackerFilter>('tab', 'available');
  const [by, setBy] = useWidgetState<TrackerGroupBy>('groupBy', 'region');
  const [player, setPlayer] = useWidgetState<string>('player', '');
  const [look, setLook] = useWidgetState<CheckView>('look', 'cards');
  const [folds, setFolds] = useWidgetState<Record<string, readonly string[]>>('folded', NO_FOLDED);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('');
  const setFolded = useCallback((keys: readonly string[]) => setFolds((now) => ({ ...now, [by]: keys })), [setFolds, by]);
  return { tab, setTab, by, setBy, player, setPlayer, look, setLook, folded: folds[by] ?? NONE, setFolded, query, setQuery, selected, setSelected };
};

export { useTrackerState };
