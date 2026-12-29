/* @layer core @kind logic */
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { NORMAL_CLOSE } from '../member/member.constants';
import { RACE_DONE_STATES } from './race.constants';
import { settleRace } from './settle-race';

const leaveRace = async (ctx: LobbyContext, ref: MemberRef): Promise<void> => {
  await ctx.book.commit(ref.lobbyId, (draft) => {
    const racer = draft.members.find((candidate) => candidate.id === ref.memberId)?.racer;
    if (racer && !RACE_DONE_STATES.includes(racer.state)) racer.state = 'removed';
  });
  ctx.hub.close(ref, NORMAL_CLOSE);
  await settleRace(ctx, ref.lobbyId);
};

export { leaveRace };
