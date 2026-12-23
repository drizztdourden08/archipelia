/* @layer electron-main @kind logic */
import type { Session } from '@archipelia/model';
import type { LiveRoomDeps } from './live-room.type';

const storedPasswordOf = async (deps: LiveRoomDeps, session: Session): Promise<string | null | undefined> => {
  const ref = session.snapshot.server.passwordRef;
  return ref ? deps.passwordOf(ref).catch(() => null) : null;
};

export { storedPasswordOf };
