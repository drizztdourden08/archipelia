/* @layer core @kind logic */
import type { Failure, PlaceSeal } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { roundAt } from './round-at';
import { NOT_HIDER, SEALED_COMMITMENT } from './seek.constants';

const sealPlace = (draft: Lobby, member: LobbyMember, { round: number, place }: PlaceSeal, now: number): Failure | null => {
  const round = roundAt(draft, number, ['hiding'], now);
  if ('code' in round) return round;
  if (!round.hiders.includes(member.id)) return NOT_HIDER;
  round.commits = [...round.commits.filter((commit) => commit.member !== member.id), { member: member.id, commitment: SEALED_COMMITMENT }];
  round.reveals = [...round.reveals.filter((reveal) => reveal.member !== member.id), { member: member.id, place }];
  return null;
};

export { sealPlace };
