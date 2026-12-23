/* @layer electron-main @kind logic */
import { IDLE_ROOM } from '@archipelia/sessions/live-room';
import type { LiveRoomSnapshot } from '@archipelia/sessions/live-room';
import { createSnapshotBatch } from './create-snapshot-batch';
import { dropRoomLink } from './drop-room-link';
import type { RoomWatch, RoomWatchContext, RoomWatchDeps } from './live-room.type';
import { openRoomLink } from './open-room-link';
import { createRoomRetryTimer } from './room-retry-timer';

const createRoomWatch = ({ sessionId, createClient, publish, log }: RoomWatchDeps): RoomWatch => {
  let state: LiveRoomSnapshot = { ...IDLE_ROOM, sessionId };
  const batch = createSnapshotBatch(() => publish(state));
  const ctx: RoomWatchContext = {
    sessionId,
    createClient,
    log,
    timer: createRoomRetryTimer(),
    link: { client: null, counters: [], generation: 0, wanted: null, tried: 0 },
    get: () => state,
    set: (patch) => {
      state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) };
      batch.schedule();
    },
  };

  const connect = () => {
    ctx.link.tried = 0;
    void openRoomLink(ctx, false);
  };

  const open: RoomWatch['open'] = (target, password) => {
    ctx.link.wanted = { target, password };
    connect();
  };

  const givePassword = (password: string) => {
    if (ctx.link.wanted) open(ctx.link.wanted.target, password);
  };

  const retry = () => {
    if (!ctx.link.wanted || state.retrying) return;
    if (state.phase !== 'reconnecting') {
      connect();
      return;
    }
    ctx.link.tried = state.attempt;
    void openRoomLink(ctx, true);
  };

  const close = () => {
    dropRoomLink(ctx);
    ctx.link.wanted = null;
    batch.cancel();
  };

  return { open, givePassword, retry, close, snapshot: () => state };
};

export { createRoomWatch };
