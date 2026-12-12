/* @layer renderer-app @kind logic */
import type { SpoilerRowData } from '@archipelia/design';
import type { TrackerGroupBy, TrackerRow } from '@archipelia/sessions/tracker';
import { ITEM_MARK, STATE_TAG } from './tracker-board.constants';

const trackerRowOf = (row: TrackerRow, by: TrackerGroupBy): SpoilerRowData => ({
  id: row.key,
  primary: by === 'player' ? row.location : `${row.finder}: ${row.location}`,
  secondary: row.item,
  mark: ITEM_MARK[row.itemType],
  state: STATE_TAG[row.state],
  receiver: row.own ? undefined : row.receiver,
  sphere: row.sphere,
  detail: `${row.location} in ${row.region ?? 'no known region'}. Found by ${row.finder}, goes to ${row.receiver}.`,
});

export { trackerRowOf };
