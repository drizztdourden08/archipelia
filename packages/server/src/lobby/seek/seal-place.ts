/* @layer core @kind logic */
import type { Failure, PlaceSeal } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember, LobbySeekReveal } from '@archipelia/model';
import { endHidingWhenDone } from './end-hiding';
import { openRound } from './open-round';
import { roundAt } from './round-at';
import { roundPhaseOf } from './round-phase-of';
import { NOT_COMMITTED, NOT_HIDER, SEALED_COMMITMENT } from './seek.constants';

const revealOf = (member: string, { place, x, y }: PlaceSeal): LobbySeekReveal => ({ member, place, ...(x === undefined ? {} : { x }), ...(y === undefined ? {} : { y }) });

const sealPlace = (draft: Lobby, member: LobbyMember, message: PlaceSeal, now: number): Failure | null => {
  const { round: number, done } = message;
  const round = roundAt(draft, number, openRound(draft)?.hiderMoves ? ['hiding', 'seeking'] : ['hiding'], now);
  if ('code' in round) return round;
  if (!round.hiders.includes(member.id)) return NOT_HIDER;
  if (roundPhaseOf(round, now) === 'seeking' && !round.commits.some((commit) => commit.member === member.id)) return NOT_COMMITTED;
  const commit = { member: member.id, commitment: SEALED_COMMITMENT, ...(done === true ? { done } : {}) };
  round.commits = [...round.commits.filter((kept) => kept.member !== member.id), commit];
  round.reveals = [...round.reveals.filter((kept) => kept.member !== member.id), revealOf(member.id, message)];
  if (done === true) endHidingWhenDone(draft, round, now);
  return null;
};

export { sealPlace };
