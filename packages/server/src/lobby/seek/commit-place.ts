/* @layer core @kind logic */
import type { Failure, PlaceCommit } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { roundAt } from './round-at';
import { NOT_HIDER } from './seek.constants';

const commitPlace = (draft: Lobby, member: LobbyMember, { round: number, commitment }: PlaceCommit, now: number): Failure | null => {
  const round = roundAt(draft, number, ['hiding'], now);
  if ('code' in round) return round;
  if (!round.hiders.includes(member.id)) return NOT_HIDER;
  round.commits = [...round.commits.filter((commit) => commit.member !== member.id), { member: member.id, commitment }];
  return null;
};

export { commitPlace };
