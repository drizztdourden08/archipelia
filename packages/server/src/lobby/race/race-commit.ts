/* @layer core @kind logic */
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { memberCommit } from '../state/member-commit';
import type { MemberChange, MemberOutcome } from '../state/member-commit.type';
import { catchUp } from './catch-up';
import { isRaceRoom } from './is-race-room';
import { NOT_A_RACE } from './race.constants';

const raceCommit = (ctx: LobbyContext, ref: MemberRef, change: MemberChange): Promise<MemberOutcome> =>
  memberCommit(ctx, ref, (draft) => (isRaceRoom(draft) ? null : NOT_A_RACE), (draft, member) => {
    catchUp(draft, ctx.now());
    return change(draft, member);
  });

export { raceCommit };
