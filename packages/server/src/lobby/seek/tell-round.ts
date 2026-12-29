/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { broadcastRace } from '../race/broadcast-race';
import { openRound } from './open-round';
import { roundNews } from './round-news';
import { scheduleRound } from './schedule-round';
import { seekOf } from './seek-of';

const tellRound = (ctx: LobbyContext, before: Lobby | undefined, lobby: Lobby): void => {
  const was = before && openRound(before);
  if (!was || JSON.stringify(seekOf(lobby).round) === JSON.stringify(was)) return;
  broadcastRace(ctx, lobby, roundNews(lobby, ctx.now()));
  scheduleRound(ctx, lobby);
};

export { tellRound };
