/* @layer renderer-app @kind component */
import { CheckTracker } from '@archipelia/design';
import { EmptyState } from '@drizztdourden08/tessera/primitives';
import type { TrackerFilter, TrackerGroupBy } from '@archipelia/sessions/tracker';
import { EMPTY_LABEL, NO_SEED_LABEL, TRACKER_GROUPS } from '../../behavior/tracker-board.constants';
import { trackedIdOf } from '../../behavior/tracked-id-of';
import { trackerNoteOf } from '../../behavior/tracker-note-of';
import { useLiveRoom } from '../../behavior/useLiveRoom';
import { useTrackerBoard } from '../../behavior/useTrackerBoard';
import { TextState } from '../TextState';
import type { TrackerWidgetProps } from './TrackerWidget.type';

const TrackerWidget = ({ session, lines }: TrackerWidgetProps) => {
  const { checked } = useLiveRoom(session, lines);
  const { state, logic, table, failed, retry, tab, player, players, filters, sections } = useTrackerBoard(trackedIdOf(session), checked);
  if (!session.output) return <EmptyState message={NO_SEED_LABEL} />;
  if (!table || !logic) return <TextState failed={failed} loadingLabel="Opening the tracker" onRetry={retry} />;
  return (
    <CheckTracker
      filters={filters}
      filter={tab}
      onFilterChange={(key) => state.setTab(key as TrackerFilter)}
      players={players}
      player={player}
      onPlayerChange={state.setPlayer}
      query={state.query}
      onQueryChange={state.setQuery}
      groupOptions={TRACKER_GROUPS}
      groupBy={state.by}
      onGroupByChange={(value) => state.setBy(value as TrackerGroupBy)}
      view={state.look}
      onViewChange={state.setLook}
      sections={sections}
      folded={state.folded}
      onFoldedChange={state.setFolded}
      selected={state.selected}
      onSelectedChange={state.setSelected}
      note={trackerNoteOf(logic, checked.length > 0, table.detail)}
      emptyLabel={EMPTY_LABEL}
    />
  );
};

export { TrackerWidget };
