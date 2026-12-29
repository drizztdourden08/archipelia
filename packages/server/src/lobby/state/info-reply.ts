/* @layer core @kind logic */
import type { LobbyInfoReply, PlayLobbyInfoReply } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_CAPABILITIES, PLAY_PROTOCOL_VERSION, PROTOCOL_NAME, PROTOCOL_VERSION, REQUIRED_CAPABILITY, lobbyJoinable } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { SERVER_NAME } from '../lobby.constants';
import { advertisedSeats } from './advertised-seats';
import { apOf } from './ap-of';
import { engineRef } from './engine-ref';
import { fixedWorlds } from './fixed-worlds';
import { legacyPhaseOf } from './legacy-phase-of';
import { limitsOf } from './limits-of';
import { playFactsOf } from './play-facts-of';
import { usedSlots } from './used-slots';

const sharedOf = (lobby: Lobby) => ({
  name: lobby.name,
  phase: lobby.phase,
  joinable: lobbyJoinable(legacyPhaseOf(lobby.phase), usedSlots(lobby) >= lobby.options.maxSlots),
  admission: lobby.options.admission,
  allowUnlisted: lobby.options.allowUnlisted,
  worlds: [...fixedWorlds(lobby)].map(([game, worldVersion]) => ({ game, worldVersion })),
  ...advertisedSeats(lobby),
});

const requiredBy = (lobby: Lobby): string[] => {
  const { play, room } = playFactsOf(lobby);
  return [...(room === 'archipelago' ? [REQUIRED_CAPABILITY] : []), ...PLAY_CAPABILITIES[play]];
};

const infoReply = (lobby: Lobby, serverVersion: string, version: number): LobbyInfoReply | PlayLobbyInfoReply => {
  const head = { type: 'lobby.info.reply' as const, server: { name: SERVER_NAME, version: serverVersion }, limits: limitsOf(lobby) };
  if (version < PLAY_PROTOCOL_VERSION) {
    const body = { ...sharedOf(lobby), phase: legacyPhaseOf(lobby.phase), engine: { ap: apOf(lobby) }, requires: { capabilities: [REQUIRED_CAPABILITY] } };
    return { ...head, protocol: { name: PROTOCOL_NAME, version: PROTOCOL_VERSION }, lobby: body };
  }
  const body = { ...sharedOf(lobby), ...engineRef(lobby), ...playFactsOf(lobby), requires: { capabilities: requiredBy(lobby) } };
  return { ...head, protocol: { name: PROTOCOL_NAME, version: PLAY_PROTOCOL_VERSION }, lobby: body };
};

export { infoReply };
