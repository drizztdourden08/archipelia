/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { openRound } from './open-round';
import { roundMark } from './round-mark';
import { settleRound } from './settle-round';
import { tellRound } from './tell-round';

const roundMoves = (current: Lobby, now: number, connected: string[]) => {
  if (!openRound(current)) return false;
  const trial = structuredClone(current);
  settleRound(trial, now, connected);
  return roundMark(trial, now) !== roundMark(current, now);
};

const settleAway = async (ctx: LobbyContext, lobbyId: string, dropped: boolean): Promise<void> => {
  const current = await ctx.book.get(lobbyId);
  if (!current) return;
  const now = ctx.now();
  if (!roundMoves(current, now, ctx.hub.connected(lobbyId))) {
    if (dropped) ctx.publish(current);
    return;
  }
  const lobby = await ctx.book.commit(lobbyId, (draft) => settleRound(draft, now, ctx.hub.connected(lobbyId)));
  ctx.publish(lobby);
  tellRound(ctx, current, lobby);
};

export { settleAway };
