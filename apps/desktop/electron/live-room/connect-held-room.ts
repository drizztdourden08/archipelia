/* @layer electron-main @kind logic */
import { targetKey, watchTarget } from '@archipelia/sessions/live-room';
import type { HeldRoom, LiveRoomDeps } from './live-room.type';

type HeldConnect = {
  deps: LiveRoomDeps;
  sessionId: string;
  held: HeldRoom;
  typed: ReadonlyMap<string, string>;
  stillHeld: () => boolean;
};

const connectHeldRoom = async ({ deps, sessionId, held, typed, stillHeld }: HeldConnect): Promise<void> => {
  const session = await deps.runOf(sessionId);
  const target = session ? watchTarget(session) : null;
  if (!session || !target || !stillHeld()) return;
  const key = targetKey(target);
  if (key === held.key) return;
  held.key = key;
  const ref = session.snapshot.server.passwordRef;
  const stored = ref ? await deps.passwordOf(ref).catch(() => null) : null;
  if (stillHeld() && held.key === key) held.watch.open(target, typed.get(sessionId) ?? stored ?? '');
};

export { connectHeldRoom };
