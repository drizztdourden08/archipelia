/* @layer core @kind logic */
import { NO_REGION, NO_SPHERE } from './tracker.constants';
import type { TrackerBucket, TrackerGroupBy, TrackerRow } from './tracker.type';

const labelOf = (row: TrackerRow, by: TrackerGroupBy): string => {
  if (by === 'player') return row.finder;
  if (by === 'sphere') return row.sphere === null ? NO_SPHERE : `Sphere ${row.sphere}`;
  return row.region ?? NO_REGION;
};

const rankOf = (row: TrackerRow, by: TrackerGroupBy): number => {
  if (by === 'player') return row.slot;
  if (by === 'sphere') return row.sphere ?? Number.MAX_SAFE_INTEGER;
  return 0;
};

const byName = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true });

const groupRows = (rows: readonly TrackerRow[], by: TrackerGroupBy): TrackerBucket[] => {
  const buckets = new Map<string, TrackerBucket & { rank: number }>();
  rows.forEach((row) => {
    const label = labelOf(row, by);
    const bucket = buckets.get(label) ?? { key: `${by}:${label}`, label, rows: [], rank: rankOf(row, by) };
    bucket.rows.push(row);
    buckets.set(label, bucket);
  });
  return [...buckets.values()]
    .sort((a, b) => a.rank - b.rank || byName(a.label, b.label))
    .map(({ key, label, rows: members }) => ({ key, label, rows: [...members].sort((a, b) => byName(a.location, b.location)) }));
};

export { groupRows };
