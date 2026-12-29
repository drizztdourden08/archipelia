/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { GONE } from '../link/link.constants';
import { activeMember } from './active-member';
import type { MemberChange, MemberGuard, MemberOutcome } from './member-commit.type';
import { rejected } from './rejected';
import { rejectionOf } from './rejection-of';

const memberCommit = async (ctx: LobbyContext, ref: MemberRef, guard: MemberGuard, change: MemberChange): Promise<MemberOutcome> => {
  let refused: Failure | null = null;
  try {
    const lobby = await ctx.book.commit(ref.lobbyId, (draft) => {
      const unfit = guard(draft);
      if (unfit) throw rejected(unfit);
      const member = activeMember(draft, ref.memberId);
      if (!member) throw rejected(GONE);
      refused = change(draft, member);
    });
    return { lobby, failure: refused };
  } catch (error) {
    const failure = rejectionOf(error);
    if (failure) return { lobby: null, failure };
    throw error;
  }
};

export { memberCommit };
