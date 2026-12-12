/* @layer core @kind logic */
import type { RunEnd, RunEndReason, Session } from '@archipelia/model';
import { readTotals, runEndOf } from '../run-end';
import { readRunChecks } from '../saved-checks/read-run-checks';
import type { LiveSession, ServiceDeps } from './service-deps.type';

const liveEnd = async (deps: ServiceDeps, session: Session, entry: LiveSession, reason: RunEndReason): Promise<RunEnd | undefined> => {
  await entry.tally.flush();
  return runEndOf({
    players: session.players ?? [],
    tally: entry.tally.snapshot(),
    endedAt: Date.now(),
    reason,
    saved: await readRunChecks(deps)(session),
    totals: await readTotals(deps.files, session),
  });
};

export { liveEnd };
