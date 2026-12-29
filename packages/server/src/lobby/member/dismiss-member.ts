/* @layer core @kind logic */
import { CLOSE_CODES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { departRound } from '../seek/depart-round';
import { tellRound } from '../seek/tell-round';
import type { Dismissal } from './dismiss-member.type';
import { pruneFiles } from './prune-files';

const dismissMember = async (ctx: LobbyContext, ref: MemberRef, { admission, reason, message, queued = false }: Dismissal) => {
  const before = await ctx.book.get(ref.lobbyId);
  const lobby = await ctx.book.commit(ref.lobbyId, (draft) => {
    const member = draft.members.find((candidate) => candidate.id === ref.memberId);
    if (!member) return;
    member.admission = admission;
    member.ready = false;
    if (reason !== undefined) member.reason = reason;
    departRound(draft, ref.memberId, ctx.now(), ctx.hub.connected(ref.lobbyId));
  });
  ctx.hub.send(ref, message);
  ctx.hub.close(ref, CLOSE_CODES.forbidden);
  ctx.uploads.forgetMember(ref);
  await (queued ? pruneFiles(ctx.deps.store, lobby) : ctx.queue(`settle:${ref.lobbyId}`, async () => pruneFiles(ctx.deps.store, (await ctx.book.get(ref.lobbyId)) ?? lobby)));
  ctx.publish(lobby);
  tellRound(ctx, before, lobby);
  return lobby;
};

export { dismissMember };
