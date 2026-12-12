/* @layer renderer-app @kind component */
import { SpoilerGroups, SpoilerTracker } from '@archipelia/design';
import type { TrackerFilter } from '@archipelia/sessions/tracker';
import { trackerControlsOf } from '../../behavior/tracker-controls-of';
import { trackerNoteOf } from '../../behavior/tracker-note-of';
import { useLiveRoom } from '../../behavior/useLiveRoom';
import { useTrackerBoard } from '../../behavior/useTrackerBoard';
import { TextState } from '../TextState';
import type { TrackerWidgetProps } from './TrackerWidget.type';

const TrackerWidget = ({ session, lines }: TrackerWidgetProps) => {
  const { watched, phase } = useLiveRoom(session, lines);
  const { state, table, failed, retry, tab, root, stats, tabs } = useTrackerBoard(session.id, watched);
  if (!table) return <TextState failed={failed} loadingLabel="Opening the tracker" onRetry={retry} />;
  return (
    <SpoilerTracker
      stats={stats}
      tabs={tabs}
      activeTab={tab}
      onTabChange={(next) => state.setTab(next as TrackerFilter)}
      controls={trackerControlsOf(state)}
      subtotal={trackerNoteOf(table.logic, phase === 'live', table.detail)}
    >
      <SpoilerGroups
        root={root}
        view={state.view}
        expanded={state.expanded}
        onExpandedChange={state.setExpanded}
        label="Tracker locations"
        emptyLabel="No location is in this list."
      />
    </SpoilerTracker>
  );
};

export { TrackerWidget };
