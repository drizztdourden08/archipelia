/* @layer testing @kind logic */
import type { LobbyOpen } from '../../messages/play-hello.type';
import type { RaceLink, RaceLobby } from './race.type';
import { decideOpenAccess } from '../../access/decide-open-access';
import { formatLobbyCode } from '../../lobby/format-lobby-code';
import { lobbyKindFailure } from '../../lobby/lobby-kind-failure';
import { newToken } from '../../node/new-token';
import { RACE_CODE_HEAD, RACE_PROTOCOL } from './race.constants';
import { sendFailure } from './send-failure';
import { sendPlay } from './send-play';

const createLobby = (link: RaceLink, request: LobbyOpen): RaceLobby => {
  link.world.serial += 1;
  const lobby: RaceLobby = {
    code: `${RACE_CODE_HEAD}${String(link.world.serial).padStart(4, '0')}`,
    joinToken: newToken(),
    hostToken: newToken(),
    name: request.lobby.name,
    kind: { play: request.lobby.play, room: request.lobby.room },
    setup: request.setup,
    phase: 'open',
    lateJoin: false,
    visibility: 'all',
    members: [],
    rev: 0,
  };
  link.world.lobbies.push(lobby);
  return lobby;
};

const handleOpen = (link: RaceLink, request: LobbyOpen): void => {
  const access = decideOpenAccess(link.world.access, { address: link.address, password: request.access.password });
  if (!access.ok) {
    sendFailure(link, access.failure, request.seq);
    return;
  }
  const kindFailure = lobbyKindFailure(request.lobby);
  if (kindFailure !== null) {
    sendFailure(link, kindFailure, request.seq);
    return;
  }
  const lobby = createLobby(link, request);
  sendPlay(link.transport, 's2c', {
    type: 'lobby.open.reply',
    ...(request.seq === undefined ? {} : { re: request.seq }),
    protocol: RACE_PROTOCOL,
    lobby: { code: formatLobbyCode(lobby.code) ?? lobby.code, joinToken: lobby.joinToken, hostToken: lobby.hostToken },
  });
};

export { handleOpen };
