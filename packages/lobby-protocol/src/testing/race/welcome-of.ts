/* @layer testing @kind logic */
import type { PlayWelcome } from '../../messages/play-server.type';
import type { RaceLobby, RaceMember } from './race.type';
import { DEFAULT_LIMITS } from '../../protocol/protocol.constants';
import { newToken } from '../../node/new-token';
import { RACE_PROTOCOL, RACE_SERVER_INFO } from './race.constants';

const welcomeOf = (lobby: RaceLobby, member: RaceMember, re?: number): PlayWelcome => ({
  type: 'welcome',
  ...(re === undefined ? {} : { re }),
  protocol: RACE_PROTOCOL,
  server: RACE_SERVER_INFO,
  lobby: {
    id: lobby.code,
    name: lobby.name,
    admission: 'open',
    allowUnlisted: true,
    phase: lobby.phase,
    play: lobby.kind.play,
    room: lobby.kind.room,
  },
  ...(member.nonce === undefined ? {} : { identity: { nonce: member.nonce } }),
  member: { id: member.id, token: newToken(), admission: 'approved', trust: 'unlisted', host: member.host },
  need: [],
  limits: DEFAULT_LIMITS,
});

export { welcomeOf };
