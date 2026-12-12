/* @layer renderer-app @kind logic */
import type { TrackerSlotIds } from '@archipelia/model';
import type { WatchedChecks } from '@archipelia/sessions/live-room';

const trackerCheckedOf = (watched: readonly WatchedChecks[]): TrackerSlotIds[] =>
  watched.map(({ slot, checkedIds }) => ({ slot, ids: checkedIds }));

export { trackerCheckedOf };
