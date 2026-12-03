/* @layer core @kind logic */
import type { Session } from './session.type';
import { LIVE_STATUSES, RESUMABLE_STATUSES, RESUME_BLOCK } from './resume-block.constants';
import { hostResumeNeed } from './host-resume-need';

const resumeBlock = (run: Session): string | undefined => {
  if (LIVE_STATUSES.includes(run.status)) return RESUME_BLOCK.live;
  if (!RESUMABLE_STATUSES.includes(run.status)) return RESUME_BLOCK.noSeed;
  return hostResumeNeed(run);
};

export { resumeBlock };
