/* @layer core @kind logic */
import type { Failure, SeekAnswer } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { roundAt } from './round-at';
import { NO_CLAIM, NOT_HIDER } from './seek.constants';

const answerClaim = (draft: Lobby, member: LobbyMember, { round: number, seeker, found }: SeekAnswer, now: number): Failure | null => {
  const round = roundAt(draft, number, ['seeking', 'revealing'], now);
  if ('code' in round) return round;
  if (!round.hiders.includes(member.id)) return NOT_HIDER;
  const claim = round.claims.find((candidate) => candidate.seeker === seeker && candidate.hider === member.id);
  if (!claim) return NO_CLAIM;
  claim.answer = found;
  return null;
};

export { answerClaim };
