/* @layer core @kind logic */
import type { LobbyContext } from '../lobby-context.type';
import { broadcastRace } from '../race/broadcast-race';
import { openRound } from './open-round';
import { roundNews } from './round-news';
import { settleRound } from './settle-round';

const tickRound = async (ctx: LobbyContext, lobbyId: string, number: number): Promise<void> => {
  const current = await ctx.book.get(lobbyId);
  if (!current || openRound(current)?.number !== number) return;
  const now = ctx.now();
  const lobby = await ctx.book.commit(lobbyId, (draft) => settleRound(draft, now, ctx.hub.connected(lobbyId)));
  ctx.publish(lobby);
  broadcastRace(ctx, lobby, roundNews(lobby, now));
};

export { tickRound };
