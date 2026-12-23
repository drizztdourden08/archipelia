/* @layer electron-main @kind logic */
import { LoginError } from 'archipelago.js';
import type { Client } from 'archipelago.js';
import { IDLE_ROOM, NO_RETRY, roomPasswordNeed } from '@archipelia/sessions/live-room';
import { dropRoomLink } from './drop-room-link';
import { LIVE_FAILED, LIVE_LOST, ROOM_ASKS_PASSWORD, ROOM_REFUSED } from './live-room.constants';
import type { RoomWatchContext } from './live-room.type';
import { loginFirst } from './login-first';
import { watchCounts } from './watch-counts';
import { watchRoom } from './watch-room';

const reasonOf = (error: unknown): string => (error instanceof LoginError ? error.errors.join(', ') : (error as Error).message);

const wrongPassword = (error: unknown): boolean => error instanceof LoginError && error.errors.includes('InvalidPassword');

const later = (ctx: RoomWatchContext, failure: { phase: 'failed' | 'closed'; error: string; reason: string }) => {
  const gen = ctx.link.generation;
  const { phase, error, reason } = failure;
  const plan = ctx.timer.plan(ctx.link.tried, () => {
    if (gen !== ctx.link.generation) return;
    ctx.link.tried = ctx.get().attempt;
    void openRoomLink(ctx, true);
  });
  if (plan) {
    ctx.set({ phase: 'reconnecting', error, ...plan, retrying: false });
    return;
  }
  ctx.log(`${error} ${reason || 'The room did not answer'}`, 'error');
  ctx.set({ phase, error, ...NO_RETRY });
};

const refused = (ctx: RoomWatchContext, error: unknown, password: string) => {
  const { sessionId } = ctx;
  let message = LIVE_FAILED;
  if (wrongPassword(error)) {
    message = password ? ROOM_REFUSED : ROOM_ASKS_PASSWORD;
    ctx.set({ passwordNeed: roomPasswordNeed({ sessionId, phase: 'failed', passwordRequired: true, passwordRefused: true }, sessionId) });
  }
  later(ctx, { phase: 'failed', error: message, reason: reasonOf(error) });
};

const watchOpened = (ctx: RoomWatchContext, room: Client, login: { url: string; password: string }) => {
  const { set, link } = ctx;
  const gen = link.generation;
  const current = () => gen === link.generation;
  return watchRoom({
    sessionId: ctx.sessionId,
    room,
    set,
    current,
    onLost: () => later(ctx, { phase: 'closed', error: LIVE_LOST, reason: 'The room closed the connection' }),
    counts: (players, skip) => watchCounts({ ...login, players, skip, set, current, track: (counter) => { link.counters.push(counter); } }),
  });
};

const openRoomLink = async (ctx: RoomWatchContext, again: boolean): Promise<void> => {
  const { wanted } = ctx.link;
  if (!wanted) return;
  dropRoomLink(ctx);
  const gen = ctx.link.generation;
  const room = ctx.createClient();
  ctx.link.client = room;
  ctx.set(again ? { retrying: true, retryAt: null } : { ...IDLE_ROOM, sessionId: ctx.sessionId, phase: 'connecting' });
  try {
    const url = await loginFirst(room, wanted.target, wanted.password);
    if (gen !== ctx.link.generation) return;
    ctx.link.tried = 0;
    await watchOpened(ctx, room, { url, password: wanted.password });
  } catch (error) {
    room.socket.disconnect();
    if (gen === ctx.link.generation) refused(ctx, error, wanted.password);
  }
};

export { openRoomLink };
