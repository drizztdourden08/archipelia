/* @layer core @kind logic */
import type { HostTarget, Session } from './session.type';
import { RESUME_BLOCK } from './resume-block.constants';

const keptSeed = (run: Session) => (run.output ? undefined : RESUME_BLOCK.noSeed);

const keptRoom = (run: Session) => (run.endpoint?.roomUrl ? undefined : RESUME_BLOCK.noRoom);

const needs: Record<HostTarget['kind'], (run: Session) => string | undefined> = {
  local: keptSeed,
  remote: keptSeed,
  'archipelago-gg': keptRoom,
};

const hostResumeNeed = (run: Session): string | undefined => needs[run.snapshot.host.kind](run);

export { hostResumeNeed };
