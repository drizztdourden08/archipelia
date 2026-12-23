/* @layer electron-main @kind logic */
import { IDLE_ROOM } from '@archipelia/sessions/live-room';
import type { LiveRoomSnapshot } from '@archipelia/sessions/live-room';
import { connectHeldRoom } from './connect-held-room';
import { createRoomWatch } from './create-room-watch';
import type { HeldRoom, LiveRoomDeps } from './live-room.type';

const idleOf = (sessionId: string): LiveRoomSnapshot => ({ ...IDLE_ROOM, sessionId });

const createLiveRoomService = (deps: LiveRoomDeps) => {
  const rooms = new Map<string, HeldRoom>();
  const typed = new Map<string, string>();
  const send = (holders: ReadonlySet<number>, snapshot: LiveRoomSnapshot) => holders.forEach((holder) => deps.emit(holder, snapshot));

  const roomOf = (sessionId: string): HeldRoom => {
    const known = rooms.get(sessionId);
    if (known) return known;
    const holders = new Set<number>();
    const watch = createRoomWatch({ sessionId, createClient: deps.createClient, log: deps.log, publish: (snapshot) => send(holders, snapshot) });
    const held = { holders, watch, key: '' };
    rooms.set(sessionId, held);
    return held;
  };

  const end = (sessionId: string) => {
    rooms.get(sessionId)?.watch.close();
    rooms.delete(sessionId);
  };

  const watch = async (sessionId: string, holder: number): Promise<LiveRoomSnapshot> => {
    const held = roomOf(sessionId);
    held.holders.add(holder);
    await connectHeldRoom({ deps, sessionId, held, typed, stillHeld: () => rooms.get(sessionId) === held });
    return rooms.get(sessionId)?.watch.snapshot() ?? idleOf(sessionId);
  };

  const unwatch = (sessionId: string, holder: number) => {
    const held = rooms.get(sessionId);
    if (held?.holders.delete(holder) && held.holders.size === 0) end(sessionId);
  };

  const dropSession = (sessionId: string) => {
    typed.delete(sessionId);
    const held = rooms.get(sessionId);
    if (!held) return;
    end(sessionId);
    send(held.holders, idleOf(sessionId));
  };

  const givePassword = (sessionId: string, password: string) => {
    const held = rooms.get(sessionId);
    if (!held) return;
    typed.set(sessionId, password);
    held.watch.givePassword(password);
  };

  return {
    watch,
    unwatch,
    dropSession,
    givePassword,
    retry: (sessionId: string) => rooms.get(sessionId)?.watch.retry(),
    releaseHolder: (holder: number) => [...rooms.keys()].forEach((sessionId) => unwatch(sessionId, holder)),
    closeAll: () => [...rooms.keys()].forEach(end),
  };
};

export { createLiveRoomService };
