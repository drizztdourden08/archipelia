/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { signedFailure } from '../race/signed-failure';
import { memberCommit } from '../state/member-commit';
import type { MemberChange } from '../state/member-commit.type';
import { rejected } from '../state/rejected';
import { isSeekRoom } from './is-seek-room';
import { roundMark } from './round-mark';
import { NOT_A_SEEK } from './seek.constants';
import type { SeekOutcome, SeekStep } from './seek.type';
import { settleRound } from './settle-round';

const seekRoomOnly = (draft: Lobby): Failure | null => (isSeekRoom(draft) ? null : NOT_A_SEEK);

const seekCommit = async (ctx: LobbyContext, ref: MemberRef, { message, now, connected }: SeekStep, change: MemberChange): Promise<SeekOutcome> => {
  let before = '';
  const outcome = await memberCommit(ctx, ref, seekRoomOnly, (draft, member) => {
    before = roundMark(draft, now);
    settleRound(draft, now, connected);
    const unsigned = signedFailure(member, message);
    if (unsigned) throw rejected(unsigned);
    const failure = change(draft, member);
    settleRound(draft, now, connected);
    return failure;
  });
  const moved = outcome.lobby !== null && roundMark(outcome.lobby, now) !== before;
  return { ...outcome, moved };
};

export { seekCommit };
