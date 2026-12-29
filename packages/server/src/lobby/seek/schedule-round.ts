/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { openRound } from './open-round';
import { tickRound } from './tick-round';

const scheduleRound = (ctx: LobbyContext, lobby: Lobby): void => {
  const round = openRound(lobby);
  if (!round) return;
  const now = ctx.now();
  const delays = [round.hideEndsAt, round.seekEndsAt].flatMap((at) => (at === undefined || at <= now ? [] : [at - now]));
  ctx.roundTimers.replace(lobby.id, delays, () => {
    void tickRound(ctx, lobby.id, round.number).catch((error: unknown) => ctx.deps.log(`seek round fault: ${String(error)}`));
  });
};

export { scheduleRound };
