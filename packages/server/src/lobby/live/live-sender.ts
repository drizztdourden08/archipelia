/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef, Outcome } from '../lobby-service.type';
import { GONE } from '../link/link.constants';
import { kindOf } from '../state/kind-of';
import { LIVE_PLAYS, NO_LIVE } from './live.constants';

const liveSender = async (ctx: LobbyContext, ref: MemberRef): Promise<Outcome<Lobby>> => {
  const lobby = await ctx.book.get(ref.lobbyId);
  const sender = lobby?.members.find((member) => member.id === ref.memberId);
  if (!lobby || !sender) return { ok: false, failure: GONE };
  return LIVE_PLAYS.includes(kindOf(lobby).play) ? { ok: true, value: lobby } : { ok: false, failure: NO_LIVE };
};

export { liveSender };
