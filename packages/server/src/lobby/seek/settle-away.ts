/* @layer core @kind logic */
import type { LobbyContext } from '../lobby-context.type';
import { openRound } from './open-round';
import { roundMark } from './round-mark';
import { settleRound } from './settle-round';
import { tellRound } from './tell-round';

const settleAway = async (ctx: LobbyContext, lobbyId: string): Promise<void> => {
  const current = await ctx.book.get(lobbyId);
  if (!current || !openRound(current)) return;
  const now = ctx.now();
  const trial = structuredClone(current);
  settleRound(trial, now, ctx.hub.connected(lobbyId));
  if (roundMark(trial, now) === roundMark(current, now)) return;
  const lobby = await ctx.book.commit(lobbyId, (draft) => settleRound(draft, now, ctx.hub.connected(lobbyId)));
  ctx.publish(lobby);
  tellRound(ctx, current, lobby);
};

export { settleAway };
