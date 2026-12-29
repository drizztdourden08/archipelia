/* @layer core @kind types */
import type { ArchipelagoPart } from '@drizztdourden08/archipelia-lobby-protocol';
import type { EngineRuntime, LobbyRaceRoom } from '@archipelia/model';
import type { createRunTally } from '@archipelia/sessions';
import type { LobbyContext } from '../lobby-context.type';

type RaceRoomPlan = { index: number; racers: LobbyRaceRoom['racers'] };

type RaceRoomRecipe = { archipelago: ArchipelagoPart; seed: number; runtime: EngineRuntime };

type RoomTally = ReturnType<typeof createRunTally>;

type RoomPortContext = {
  roomPorts: Set<number>;
  book: Pick<LobbyContext['book'], 'list'>;
  deps: Pick<LobbyContext['deps'], 'roomProbeHost'>;
};

export type { RaceRoomPlan, RaceRoomRecipe, RoomPortContext, RoomTally };
