/* @layer renderer-app @kind logic */
import type { LiveRoomSnapshot, LiveRoomTarget } from '@archipelia/sessions/live-room';
import { targetKey } from '@archipelia/sessions/live-room';
import { logFailure } from '../../../hooks/log-failure';
import { appApi } from '../../../ipc/app-api';
import { useLiveRoomStore } from '../../../stores/useLiveRoomStore';

const held = new Map<string, { count: number; key: string }>();

let listening = false;

const applyHeld = (snapshot: LiveRoomSnapshot) => {
  if (snapshot.sessionId !== null && held.has(snapshot.sessionId)) useLiveRoomStore.getState().apply(snapshot);
};

const watch = async (sessionId: string): Promise<void> => {
  try {
    applyHeld(await appApi().liveRoomWatch(sessionId));
  } catch (error) {
    logFailure('The room could not be watched.', error);
  }
};

const release = (sessionId: string) => {
  const entry = held.get(sessionId);
  if (!entry) return;
  entry.count -= 1;
  if (entry.count > 0) return;
  held.delete(sessionId);
  useLiveRoomStore.getState().forget(sessionId);
  void appApi().liveRoomUnwatch(sessionId);
};

const holdLiveRoom = (target: LiveRoomTarget): (() => void) => {
  if (!listening) {
    listening = true;
    appApi().onLiveRoomEvent(applyHeld);
  }
  const { sessionId } = target;
  const key = targetKey(target);
  const entry = held.get(sessionId) ?? { count: 0, key: '' };
  held.set(sessionId, entry);
  entry.count += 1;
  if (entry.key !== key) {
    entry.key = key;
    void watch(sessionId);
  }
  return () => release(sessionId);
};

export { holdLiveRoom };
