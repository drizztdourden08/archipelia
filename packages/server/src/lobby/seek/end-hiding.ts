/* @layer core @kind logic */
import type { Lobby, LobbyRound } from '@archipelia/model';
import { roundPhaseOf } from './round-phase-of';

const endHidingWhenDone = ({ members }: Lobby, round: LobbyRound, now: number): void => {
  if (roundPhaseOf(round, now) !== 'hiding') return;
  const present = round.hiders.filter((hider) => members.some((member) => member.id === hider && member.admission === 'approved'));
  if (!present.every((hider) => round.commits.some((commit) => commit.member === hider && commit.done === true))) return;
  if (round.seekEndsAt !== undefined) round.seekEndsAt -= round.hideEndsAt - now;
  round.hideEndsAt = now;
};

export { endHidingWhenDone };
