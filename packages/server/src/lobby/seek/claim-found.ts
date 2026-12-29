/* @layer core @kind logic */
import type { Failure, SeekFound } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { roundAt } from './round-at';
import { NOT_COMMITTED, NOT_SEEKER } from './seek.constants';

const claimFound = (draft: Lobby, member: LobbyMember, { round: number, hider, place }: SeekFound, now: number): Failure | null => {
  const round = roundAt(draft, number, ['seeking'], now);
  if ('code' in round) return round;
  if (!round.seekers.includes(member.id)) return NOT_SEEKER;
  if (!round.commits.some((commit) => commit.member === hider)) return NOT_COMMITTED;
  const others = round.claims.filter((claim) => claim.seeker !== member.id || claim.hider !== hider);
  round.claims = [...others, { seeker: member.id, hider, at: now, ...(place === undefined ? {} : { place }) }];
  return null;
};

export { claimFound };
