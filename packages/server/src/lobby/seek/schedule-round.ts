/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { openRound } from './open-round';
import { tickRound } from './tick-round';

const scheduleRound = (ctx: LobbyContext, lobby: Lobby): void => {
  const round = openRound(lobby);
  if (!round) return;
  for (const at of [round.hideEndsAt, round.seekEndsAt]) {
    if (at === undefined) continue;
    setTimeout(() => {
      void tickRound(ctx, lobby.id, round.number).catch((error: unknown) => ctx.deps.log(`seek round fault: ${String(error)}`));
    }, Math.max(0, at - ctx.now())).unref();
  }
};

export { scheduleRound };
