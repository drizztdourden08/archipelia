/* @layer core @kind logic */
import type { LobbyStarted } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { roomInfo } from '../start/room-info';
import { slotResult } from '../start/slot-result';

const racerStarted = async (ctx: LobbyContext, lobby: Lobby, memberId: string): Promise<LobbyStarted | null> => {
  const raceRoom = lobby.raceRooms?.find((candidate) => candidate.racers.some((racer) => racer.memberId === memberId));
  const racer = raceRoom?.racers.find((candidate) => candidate.memberId === memberId);
  if (!raceRoom || !racer || !lobby.engine || raceRoom.room.state !== 'hosting') return null;
  return {
    type: 'lobby.started',
    seed: raceRoom.room.seed,
    engine: { ap: lobby.engine.ap },
    room: await roomInfo(ctx, lobby, raceRoom.room, memberId),
    slots: [slotResult(raceRoom.room, racer.slot, raceRoom.game)],
  };
};

export { racerStarted };
