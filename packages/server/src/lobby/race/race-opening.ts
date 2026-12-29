/* @layer core @kind logic */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { isRaceRoom } from './is-race-room';
import { resultsMessage } from './results-message';
import { standingsMessages } from './standings-messages';
import { startMessages } from './start-messages';

const raceOpening = (lobby: Lobby, member: LobbyMember): PlayServerMessage[] => {
  if (!isRaceRoom(lobby) || member.protocol !== PLAY_PROTOCOL_VERSION) return [];
  if (lobby.phase === 'countdown') return startMessages(lobby);
  if (lobby.phase === 'running') return [...startMessages(lobby), ...standingsMessages(lobby)];
  return lobby.phase === 'finished' ? [resultsMessage(lobby)] : [];
};

export { raceOpening };
