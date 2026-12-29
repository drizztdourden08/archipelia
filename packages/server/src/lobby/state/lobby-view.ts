/* @layer core @kind logic */
import type { LobbyState, PlayLobbyState, PlayStateMember, StateMember } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { SERVER_NAME, UNKNOWN_BUILD_CODE } from '../lobby.constants';
import { isRaceRoom } from '../race/is-race-room';
import { raceOf } from '../race/race-of';
import { advertisedSeats } from './advertised-seats';
import { apOf } from './ap-of';
import { engineRef } from './engine-ref';
import { kindOf } from './kind-of';
import { legacyPhaseOf } from './legacy-phase-of';
import { liveMembers } from './live-members';

const slotView = ({ name, game, state, reason }: LobbyMember['slots'][number]) => (reason === undefined ? { name, game, state } : { name, game, state, reason });

const memberView = (member: LobbyMember, serverVersion: string): StateMember => ({
  id: member.id,
  displayName: member.displayName,
  client: member.client ? { name: member.client.name, version: member.client.version } : { name: SERVER_NAME, version: serverVersion },
  trust: member.trust,
  admission: member.admission,
  ready: member.ready,
  slots: member.slots.map(slotView),
});

const lostLink = (member: LobbyMember, connected: string[]) => member.kind !== 'host' && !connected.includes(member.id);

const playMemberView = (member: LobbyMember, serverVersion: string, connected: string[]): PlayStateMember => ({
  ...memberView(member, serverVersion),
  host: member.host === true || member.kind === 'host',
  buildCode: member.buildCode ?? UNKNOWN_BUILD_CODE,
  ...(member.game ? { game: member.game } : {}),
  ...(member.identity ? { identity: member.identity.state } : {}),
  ...(lostLink(member, connected) ? { away: true as const } : {}),
});

const rosterOf = <Row>(lobby: Lobby, viewer: LobbyMember, rowOf: (member: LobbyMember) => Row) => {
  if (viewer.admission !== 'pending') return { members: liveMembers(lobby).map(rowOf) };
  const others = liveMembers(lobby).filter((member) => member.id !== viewer.id);
  const approved = others.filter((member) => member.admission === 'approved').length;
  return { members: [rowOf(viewer)], others: { approved, pending: others.length - approved } };
};

const lobbyView = (lobby: Lobby, viewer: LobbyMember, serverVersion: string, connected: string[]): LobbyState | PlayLobbyState => {
  const base = { type: 'lobby.state' as const, rev: lobby.rev, phase: lobby.phase, ...advertisedSeats(lobby) };
  if (viewer.protocol !== PLAY_PROTOCOL_VERSION) {
    return { ...base, phase: legacyPhaseOf(lobby.phase), engine: { ap: apOf(lobby) }, ...rosterOf(lobby, viewer, (member) => memberView(member, serverVersion)) };
  }
  const builds = lobby.builds ? { builds: lobby.builds } : {};
  const late = isRaceRoom(lobby) ? { lateJoin: raceOf(lobby).lateJoin } : {};
  return { ...base, ...engineRef(lobby), ...kindOf(lobby), ...builds, ...late, ...rosterOf(lobby, viewer, (member) => playMemberView(member, serverVersion, connected)) };
};

export { lobbyView };
