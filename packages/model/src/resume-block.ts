/* @layer core @kind logic */
import type { Session } from './session.type';
import { LIVE_STATUSES, RESUMABLE_STATUSES, RESUME_BLOCK } from './resume-block.constants';

const resumeBlock = (run: Session): string | undefined => {
  if (LIVE_STATUSES.includes(run.status)) return RESUME_BLOCK.live;
  if (!RESUMABLE_STATUSES.includes(run.status) || !run.output) return RESUME_BLOCK.noSeed;
  return run.snapshot.host.kind === 'local' ? undefined : RESUME_BLOCK.notLocal;
};

export { resumeBlock };
