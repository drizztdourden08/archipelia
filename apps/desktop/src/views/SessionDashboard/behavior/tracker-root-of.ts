/* @layer renderer-app @kind logic */
import type { SpoilerCount, SpoilerGroup } from '@archipelia/design';
import { countRows } from '@archipelia/sessions/tracker';
import type { TrackerBucket, TrackerGroupBy } from '@archipelia/sessions/tracker';
import { trackerRowOf } from './tracker-row-of';

const countsOf = (bucket: TrackerBucket, reach: boolean): SpoilerCount[] => {
  const counts = countRows(bucket.rows);
  const total: SpoilerCount = { key: 'total', value: counts.total, label: 'locations' };
  const checked: SpoilerCount = { key: 'checked', value: counts.checked, label: 'checked' };
  return reach
    ? [total, { key: 'available', value: counts.available, label: 'available' }, checked]
    : [total, checked];
};

const trackerRootOf = (buckets: readonly TrackerBucket[], by: TrackerGroupBy, reach: boolean): SpoilerGroup => ({
  key: 'root',
  label: '',
  counts: [],
  rows: [],
  children: buckets.map((bucket) => ({
    key: bucket.key,
    label: bucket.label,
    counts: countsOf(bucket, reach),
    rows: bucket.rows.map((row) => trackerRowOf(row, by)),
    children: [],
  })),
});

export { trackerRootOf };
