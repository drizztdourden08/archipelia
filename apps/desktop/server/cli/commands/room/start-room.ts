/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { CommandContext } from '../../cli.type';
import { jobProgress } from '../../progress/job-progress';
import { addressOf } from './address-of';
import { NOT_READY_HINT, NOT_READY_MARK, ROOM_TIMEOUT_MS } from './room.constants';
import type { RoomOutcome } from './room.type';
import { waitForRoom } from './wait-for-room';

const problemOf = (view: AdminLobby | null, name: string, address: string | null): string | null => {
  if (!view) return `The room is still starting. Follow it with: archipelia-server watch ${name}`;
  if (view.phase === 'failed') return `The room did not start: ${view.failure?.message ?? 'no reason was given'}`;
  return address ? null : `The room is not up (the lobby is ${view.phase}).`;
};

const callStart = async (client: AdminClient, lobbyId: string) => {
  try {
    await client.call('lobby.start', { lobbyId });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!message.includes(NOT_READY_MARK)) throw error;
    throw new Error(`${message}\n${NOT_READY_HINT}`, { cause: error });
  }
};

const startRoom = async (
  client: AdminClient, context: Pick<CommandContext, 'json' | 'out' | 'raw'>, lobby: { id: string; name: string },
): Promise<RoomOutcome> => {
  const progress = jobProgress(client, context);
  const waiting = waitForRoom(client, lobby.id, ROOM_TIMEOUT_MS);
  let view: AdminLobby | null;
  try {
    await callStart(client, lobby.id);
    view = await waiting.done;
  } finally {
    waiting.stop();
    progress.stop();
  }
  const address = view?.room?.state === 'hosting' ? addressOf(view) : null;
  return { view, address, problem: problemOf(view, lobby.name, address) };
};

export { startRoom };
