/* @layer core @kind logic */
import type { LobbyBrowseReply, LobbyBrowseRequest, PlayLobbyBrowseReply } from '@drizztdourden08/archipelia-lobby-protocol';
import { LOBBY_BROWSE_MAX, PLAY_PROTOCOL_VERSION, PROTOCOL_NAME, negotiateProtocol } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { protocolGate } from '../join/protocol-gate';
import type { LobbyContext } from '../lobby-context.type';
import type { Outcome } from '../lobby-service.type';
import { SERVER_NAME } from '../lobby.constants';
import { browsedLobby } from '../state/browsed-lobby';
import { playBrowsedLobby } from '../state/play-browsed-lobby';

const rowsOf = <Row>(lobbies: Lobby[], rowOf: (lobby: Lobby, joinToken: string) => Row): Row[] =>
  lobbies.flatMap((lobby) => (lobby.joinToken === undefined ? [] : [rowOf(lobby, lobby.joinToken)])).slice(0, LOBBY_BROWSE_MAX);

const lobbyBrowse = async (ctx: LobbyContext, request: LobbyBrowseRequest): Promise<Outcome<LobbyBrowseReply | PlayLobbyBrowseReply>> => {
  const negotiated = negotiateProtocol(request.protocol.versions);
  if (!negotiated.ok) return negotiated;
  const { version } = negotiated;
  const listed = (await ctx.book.list())
    .filter((lobby) => lobby.options.listed === true && lobby.phase === 'open' && protocolGate(lobby, version) === null)
    .sort((a, b) => a.createdAt - b.createdAt);
  const head = {
    type: 'lobby.browse.reply' as const,
    protocol: { name: PROTOCOL_NAME, version },
    server: { name: SERVER_NAME, version: ctx.deps.serverVersion },
    ...(request.seq === undefined ? {} : { re: request.seq }),
  };
  if (version < PLAY_PROTOCOL_VERSION) return { ok: true, value: { ...head, lobbies: rowsOf(listed, browsedLobby) } };
  return { ok: true, value: { ...head, lobbies: rowsOf(listed, playBrowsedLobby) } };
};

export { lobbyBrowse };
