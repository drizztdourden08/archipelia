/* @layer server @kind logic */
import { setPath } from '../commands/lobby/set-path';
import { TOP_KEYS } from './multiworld.constants';
import type { Multiworld } from './multiworld.type';
import { readEngineSection } from './read-engine-section';
import { readGamesSection } from './read-games-section';
import { readLobbySection } from './read-lobby-section';
import { readOptionsSection } from './read-options-section';
import { readPlayersSection } from './read-players-section';
import { readRecord } from './read-record';
import { readRoomSection } from './read-room-section';

const parseMultiworld = (raw: unknown, base: string): Multiworld => {
  const file = readRecord(raw ?? {}, '', TOP_KEYS);
  const lobby = readLobbySection(file.lobby);
  const entries = [...lobby.entries, ...readOptionsSection(file.options), ...readRoomSection(file.room)];
  const engine = readEngineSection(file.engine);
  return {
    name: lobby.name,
    ...(engine === undefined ? {} : { engine }),
    settings: entries.reduce(setPath, {}),
    games: readGamesSection(file.games, base),
    players: readPlayersSection(file.players, base),
  };
};

export { parseMultiworld };
