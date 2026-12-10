/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';

type RoomWait = { done: Promise<AdminLobby | null>; stop: () => void };

const settled = (lobby: AdminLobby): boolean =>
  lobby.phase === 'failed' || lobby.phase === 'closed' || (lobby.phase === 'hosting' && lobby.room?.state === 'hosting');

const waitForRoom = (client: AdminClient, lobbyId: string, timeoutMs: number): RoomWait => {
  let finish: (lobby: AdminLobby | null) => void = () => undefined;
  const done = new Promise<AdminLobby | null>((resolve) => {
    finish = resolve;
  });
  const timer = setTimeout(() => finish(null), timeoutMs);
  const off = client.on('lobby.detail', (message) => {
    const lobby = message.lobby as AdminLobby | null;
    if (lobby?.id === lobbyId && settled(lobby)) finish(lobby);
  });
  const stop = () => {
    clearTimeout(timer);
    off();
  };
  return { done: done.finally(stop), stop };
};

export { waitForRoom };
