/* @layer core @kind logic */
import type { Failure, PlaceReveal } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { roundAt } from './round-at';
import { MISMATCH, NOT_COMMITTED } from './seek.constants';

const revealPlace = (draft: Lobby, member: LobbyMember, { round: number, place }: PlaceReveal, proof: { commitment: string; now: number }): Failure | null => {
  const round = roundAt(draft, number, ['revealing'], proof.now);
  if ('code' in round) return round;
  const commit = round.commits.find((candidate) => candidate.member === member.id);
  if (!commit) return NOT_COMMITTED;
  if (commit.commitment !== proof.commitment) return MISMATCH;
  round.reveals = [...round.reveals.filter((reveal) => reveal.member !== member.id), { member: member.id, place }];
  return null;
};

export { revealPlace };
