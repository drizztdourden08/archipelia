/* @layer core @kind logic */
import type { RunPlayer, SavedChecks } from '@archipelia/model';
import type { RunTally } from './run-end.type';

const checkedCount = ({ slot, name }: RunPlayer, tally: RunTally, saved: readonly SavedChecks[]): number =>
  Math.max(tally.checks[name] ?? 0, saved.find((entry) => entry.slot === slot)?.ids.length ?? 0);

export { checkedCount };
