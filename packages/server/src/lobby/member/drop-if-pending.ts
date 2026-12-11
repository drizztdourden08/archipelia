/* @layer core @kind logic */
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { leaveLobby } from './leave-lobby';

const dropIfPending = async (ctx: LobbyContext, ref: MemberRef) => {
  if (ctx.hub.connected(ref.lobbyId).includes(ref.memberId)) return;
  const lobby = await ctx.book.get(ref.lobbyId);
  if (lobby?.members.find((member) => member.id === ref.memberId)?.admission !== 'pending') return;
  await leaveLobby(ctx, ref);
};

export { dropIfPending };
