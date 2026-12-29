/* @layer core @kind logic */
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { isRaceRoom } from '../race/is-race-room';
import { leaveRace } from '../race/leave-race';
import { RACE_PHASES } from '../race/race.constants';
import { departRound } from '../seek/depart-round';
import { tellRound } from '../seek/tell-round';
import { NORMAL_CLOSE, SEATED_PHASES } from './member.constants';
import { pruneFiles } from './prune-files';

const leaveLobby = async (ctx: LobbyContext, ref: MemberRef) => {
  const current = await ctx.book.get(ref.lobbyId);
  if (current && isRaceRoom(current) && RACE_PHASES.includes(current.phase)) return leaveRace(ctx, ref);
  if (current && SEATED_PHASES.includes(current.phase)) {
    ctx.hub.close(ref, NORMAL_CLOSE);
    ctx.uploads.forgetLater(ref);
    return;
  }
  const lobby = await ctx.book.commit(ref.lobbyId, (draft) => {
    departRound(draft, ref.memberId, ctx.now(), ctx.hub.connected(ref.lobbyId));
    draft.members = draft.members.filter((member) => member.id !== ref.memberId);
    draft.worlds = draft.worlds.filter((world) => world.memberId !== ref.memberId);
  });
  ctx.hub.close(ref, NORMAL_CLOSE);
  ctx.uploads.forgetMember(ref);
  await ctx.queue(`settle:${ref.lobbyId}`, async () => pruneFiles(ctx.deps.store, (await ctx.book.get(ref.lobbyId)) ?? lobby));
  ctx.publish(lobby);
  tellRound(ctx, current, lobby);
};

export { leaveLobby };
