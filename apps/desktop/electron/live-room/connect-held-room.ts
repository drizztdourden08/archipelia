/* @layer electron-main @kind logic */
import { targetKey, watchTarget } from '@archipelia/sessions/live-room';
import type { HeldConnect } from './connect-held-room.type';
import { storedPasswordOf } from './stored-password-of';

const connectHeldRoom = async ({ deps, sessionId, held, typed, stillHeld }: HeldConnect): Promise<void> => {
  const session = await deps.runOf(sessionId);
  const target = session ? watchTarget(session) : null;
  if (!session || !target || !stillHeld()) return;
  const key = targetKey(target);
  if (key === held.key) return;
  held.key = key;
  const stored = await storedPasswordOf(deps, session);
  if (stillHeld() && held.key === key) held.watch.open(target, typed.get(sessionId) ?? stored ?? '');
};

export { connectHeldRoom };
