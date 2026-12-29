/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { raceOf } from './race-of';

const startRace = async (ctx: LobbyContext, lobbyId: string, startAt: number): Promise<void> => {
  const due = (lobby: Lobby | undefined) => lobby?.phase === 'countdown' && raceOf(lobby).startAt === startAt;
  if (!due(await ctx.book.get(lobbyId))) return;
  ctx.publish(await ctx.book.commit(lobbyId, (draft) => {
    if (due(draft)) draft.phase = 'running';
  }));
};

const scheduleStart = (ctx: LobbyContext, lobby: Lobby): void => {
  const { startAt, countdownMs = 0 } = raceOf(lobby);
  if (startAt === undefined) return;
  setTimeout(() => {
    void startRace(ctx, lobby.id, startAt).catch((error: unknown) => ctx.deps.log(`race start fault: ${String(error)}`));
  }, countdownMs).unref();
};

export { scheduleStart };
