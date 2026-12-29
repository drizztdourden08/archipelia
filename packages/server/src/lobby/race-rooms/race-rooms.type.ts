/* @layer core @kind types */
import type { ArchipelagoPart } from '@drizztdourden08/archipelia-lobby-protocol';
import type { EngineRuntime, LobbyRaceRoom } from '@archipelia/model';
import type { createRunTally } from '@archipelia/sessions';

type RaceRoomPlan = { index: number; racers: LobbyRaceRoom['racers'] };

type RaceRoomRecipe = { archipelago: ArchipelagoPart; seed: number; runtime: EngineRuntime };

type RoomTally = ReturnType<typeof createRunTally>;

export type { RaceRoomPlan, RaceRoomRecipe, RoomTally };
