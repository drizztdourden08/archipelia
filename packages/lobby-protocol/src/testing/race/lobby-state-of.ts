/* @layer testing @kind logic */
import type { PlayLobbyState } from '../../messages/play-server.type';
import type { RaceLobby } from './race.type';

const lobbyStateOf = (lobby: RaceLobby): PlayLobbyState => ({
  type: 'lobby.state',
  rev: lobby.rev,
  phase: lobby.phase,
  play: lobby.kind.play,
  room: lobby.kind.room,
  lateJoin: lobby.lateJoin,
  members: lobby.members.map((member) => ({
    id: member.id,
    displayName: member.displayName,
    client: member.client,
    trust: 'unlisted',
    admission: member.state === 'removed' ? 'removed' : 'approved',
    ready: member.state === 'ready',
    slots: [],
    host: member.host,
    buildCode: member.buildCode,
    identity: member.identity,
    ...(member.game === undefined ? {} : { game: member.game }),
  })),
});

export { lobbyStateOf };
