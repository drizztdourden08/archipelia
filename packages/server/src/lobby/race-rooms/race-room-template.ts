/* @layer core @kind logic */
import type { Lobby, LobbySetupRecord, SessionTemplate } from '@archipelia/model';
import { lobbyTemplateId } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { roomPassword } from '../start/room-password';
import type { RaceRoomPlan, RaceRoomRecipe } from './race-rooms.type';
import { racerPlayerFile } from './racer-player-file';

const raceRoomTemplate = (ctx: LobbyContext, lobby: Lobby & { setup: LobbySetupRecord }, { index, racers }: RaceRoomPlan, { archipelago, seed }: RaceRoomRecipe): SessionTemplate => ({
  id: `${lobbyTemplateId(lobby.id)}-${index + 1}`,
  name: `${lobby.name} ${index + 1}`,
  players: racers.map(({ slot }, number) => ({
    kind: 'set',
    slot: number + 1,
    name: slot,
    game: archipelago.game,
    source: { kind: 'yaml', fileName: `${slot}.yaml`, yaml: racerPlayerFile(archipelago, lobby.setup, slot) },
  })),
  generator: { ...lobby.options.generator, race: lobby.options.generator.race && lobby.setup.form === 'shared', seed },
  server: { ...lobby.options.server, passwordRef: roomPassword(lobby.options.server) },
  host: lobby.options.room,
  updatedAt: ctx.now(),
});

export { raceRoomTemplate };
