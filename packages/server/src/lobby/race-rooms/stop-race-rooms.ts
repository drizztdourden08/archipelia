/* @layer core @kind logic */
import type { LobbyContext } from '../lobby-context.type';

const stopRaceRooms = async (ctx: LobbyContext, lobbyId: string): Promise<void> => {
  const lobby = await ctx.book.get(lobbyId);
  const rooms = (lobby?.raceRooms ?? []).filter(({ room }) => room.state === 'hosting');
  if (rooms.length === 0) return;
  await Promise.all(rooms.map(async ({ sessionId }) => {
    await ctx.deps.runner.stop(sessionId).catch(() => undefined);
    await ctx.deps.runner.release?.(sessionId);
  }));
  ctx.publish(await ctx.book.commit(lobbyId, (draft) => {
    for (const { room } of draft.raceRooms ?? []) room.state = 'stopped';
  }));
};

export { stopRaceRooms };
