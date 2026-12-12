/* @layer core @kind logic */
import type { RunEnd } from '@archipelia/model';
import { checkedCount } from './checked-count';
import type { RunEndInput } from './run-end.type';
import { slotEndOf } from './slot-end-of';
import { tallyOfLines } from './tally-of-lines';

const runEndOf = ({ players, endedAt, reason, tally, lines = [], saved = [], totals = {} }: RunEndInput): RunEnd | undefined => {
  const counted = tally ?? tallyOfLines(lines, players.map((player) => player.name));
  const { startedAt } = counted;
  if (startedAt === undefined) return undefined;
  const slots = players.map((player) => slotEndOf({
    slot: player.slot,
    checked: checkedCount(player, counted, saved),
    total: totals[player.name],
    goalAt: counted.goals[player.name],
    seen: counted.seen[player.name],
    online: counted.online[player.name] ?? false,
    startedAt,
    endedAt,
  }));
  return {
    version: 1,
    reason,
    startedAt,
    endedAt,
    durationMs: Math.max(0, endedAt - startedAt),
    finished: slots.filter((slot) => slot.status === 'goal').length,
    slots,
  };
};

export { runEndOf };
