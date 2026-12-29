/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { GONE } from '../link/link.constants';
import { kindOf } from '../state/kind-of';
import { LIVE_PLAYS, NO_LIVE } from './live.constants';

const liveSender = async (ctx: LobbyContext, ref: MemberRef): Promise<Lobby | Failure> => {
  const lobby = await ctx.book.get(ref.lobbyId);
  const sender = lobby?.members.find((member) => member.id === ref.memberId);
  if (!lobby || !sender) return GONE;
  return LIVE_PLAYS.includes(kindOf(lobby).play) ? lobby : NO_LIVE;
};

export { liveSender };
