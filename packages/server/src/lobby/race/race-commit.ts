/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { GONE } from '../link/link.constants';
import { activeMember } from '../state/active-member';
import { rejected } from '../state/rejected';
import { rejectionOf } from '../state/rejection-of';
import { catchUp } from './catch-up';
import { isRaceRoom } from './is-race-room';
import { NOT_A_RACE } from './race.constants';
import type { RaceChange, RaceOutcome } from './race.type';

const raceCommit = async (ctx: LobbyContext, ref: MemberRef, change: RaceChange): Promise<RaceOutcome> => {
  let refused: Failure | null = null;
  try {
    const lobby = await ctx.book.commit(ref.lobbyId, (draft) => {
      if (!isRaceRoom(draft)) throw rejected(NOT_A_RACE);
      const member = activeMember(draft, ref.memberId);
      if (!member) throw rejected(GONE);
      catchUp(draft, ctx.now());
      refused = change(draft, member);
    });
    return { lobby, failure: refused };
  } catch (error) {
    const failure = rejectionOf(error);
    if (failure) return { lobby: null, failure };
    throw error;
  }
};

export { raceCommit };
