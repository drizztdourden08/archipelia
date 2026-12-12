/* @layer renderer-app @kind logic */
import type { CheckSection } from '@archipelia/design';
import { areaArtOf, countRows, groupRows } from '@archipelia/sessions/tracker';
import type { TrackerGroupBy, TrackerRow } from '@archipelia/sessions/tracker';
import { trackerArtUrlOf } from './tracker-art-url-of';
import { trackerCheckOf } from './tracker-check-of';

const trackerSectionsOf = (all: readonly TrackerRow[], shown: readonly TrackerRow[], by: TrackerGroupBy, reach: boolean): CheckSection[] => {
  const totals = new Map(groupRows(all, by).map((bucket) => [bucket.key, countRows(bucket.rows)]));
  return groupRows(shown, by).map(({ key, label, rows }) => {
    const counts = totals.get(key) ?? countRows(rows);
    return {
      key,
      label,
      art: by === 'region' ? trackerArtUrlOf('areas', areaArtOf(label)) : undefined,
      checked: counts.checked,
      total: counts.total,
      available: reach ? counts.available : undefined,
      locked: reach ? counts.locked : undefined,
      checks: rows.map(trackerCheckOf),
    };
  });
};

export { trackerSectionsOf };
