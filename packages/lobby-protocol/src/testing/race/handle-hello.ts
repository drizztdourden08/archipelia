/* @layer testing @kind logic */
import type { PlayHello } from '../../messages/play-hello.type';
import type { Failure } from '../../protocol/protocol.type';
import type { RaceLink, RaceLobby, RaceMember } from './race.type';
import { checkPlayHello } from '../../hello/check-play-hello';
import { newToken } from '../../node/new-token';
import { lobbyNotFoundFailure } from '../../lobby/lobby-not-found-failure';
import { broadcastState } from './broadcast-state';
import { findLobby } from './find-lobby';
import { sendFailure } from './send-failure';
import { sendPlay } from './send-play';
import { welcomeOf } from './welcome-of';

const lateAllowed = (lobby: RaceLobby): boolean =>
  lobby.lateJoin && (lobby.phase === 'countdown' || lobby.phase === 'running');

const lockedFailure = (lobby: RaceLobby, host: boolean): Failure | null => {
  if (host || lobby.phase === 'open' || lateAllowed(lobby)) return null;
  return { code: 'lobby-locked', message: 'This race has started and takes no late players.' };
};

const identityOf = (hello: PlayHello): Pick<RaceMember, 'identity' | 'publicKey' | 'nonce'> =>
  hello.identity === undefined
    ? { identity: 'none' }
    : { identity: 'pending', publicKey: hello.identity.publicKey, nonce: newToken() };

const memberOf = (link: RaceLink, hello: PlayHello, host: boolean, lobby: RaceLobby): RaceMember => ({
  id: `m_${lobby.members.length + 1}`,
  displayName: hello.player.displayName,
  client: { name: hello.client.name, version: hello.client.version },
  host,
  buildCode: hello.buildCode,
  ...(hello.game === undefined ? {} : { game: hello.game }),
  transport: link.transport,
  ...identityOf(hello),
  counter: 0,
  state: lobby.phase === 'open' ? 'waiting' : 'running',
});

const helloFailure = (hello: PlayHello, lobby: RaceLobby, host: boolean): Failure | null =>
  checkPlayHello(hello, { ...lobby.kind, game: lobby.setup.game }) ?? lockedFailure(lobby, host);

const handleHello = (link: RaceLink, hello: PlayHello): void => {
  const lobby = findLobby(link.world, hello.lobby);
  if (lobby === undefined) {
    sendFailure(link, lobbyNotFoundFailure(), hello.seq);
    return;
  }
  const host = hello.host === lobby.hostToken;
  const failure = helloFailure(hello, lobby, host);
  if (failure !== null) {
    sendFailure(link, failure, hello.seq);
    return;
  }
  const member = memberOf(link, hello, host, lobby);
  lobby.members.push(member);
  link.lobby = lobby;
  link.member = member;
  const { game, play, options, facts } = lobby.setup;
  sendPlay(link.transport, 's2c', welcomeOf(lobby, member, hello.seq));
  sendPlay(link.transport, 's2c', { type: 'lobby.setup', setup: { game, play, options, facts } });
  broadcastState(lobby);
};

export { handleHello };
