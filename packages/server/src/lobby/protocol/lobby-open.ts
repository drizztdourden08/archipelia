/* @layer core @kind logic */
import type { Failure, LobbyKind, LobbyOpen, LobbyOpenReply } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSION, PROTOCOL_NAME, formatLobbyCode, lobbyKindFailure, needsPlayProtocolFailure, negotiateProtocol } from '@drizztdourden08/archipelia-lobby-protocol';
import { openGameLobby } from '../host/open-game-lobby';
import type { LobbyContext } from '../lobby-context.type';
import type { Outcome } from '../lobby-service.type';
import { worldSetup } from '../worlds/world-setup';
import { NO_ENGINE } from './protocol.constants';

const engineFailure = async (ctx: LobbyContext, { room }: LobbyKind): Promise<Failure | null> =>
  room === 'archipelago' && !(await ctx.deps.activeEngine()) ? NO_ENGINE : null;

const lobbyOpen = async (ctx: LobbyContext, request: LobbyOpen, address: string): Promise<Outcome<LobbyOpenReply>> => {
  const negotiated = negotiateProtocol(request.protocol.versions);
  if (!negotiated.ok) return negotiated;
  if (negotiated.version < PLAY_PROTOCOL_VERSION) return { ok: false, failure: needsPlayProtocolFailure(request.lobby) };
  const access = await ctx.access.decide(address, request.access.password);
  if (!access.ok) return access;
  const refused = lobbyKindFailure(request.lobby) ?? (await engineFailure(ctx, request.lobby));
  if (refused) return { ok: false, failure: refused };
  const setup = await worldSetup(ctx, request);
  if (!setup.ok) return setup;
  const { lobby, hostToken } = await openGameLobby(ctx, { ...request, setup: setup.value });
  const reply: LobbyOpenReply = {
    type: 'lobby.open.reply',
    ...(request.seq === undefined ? {} : { re: request.seq }),
    protocol: { name: PROTOCOL_NAME, version: negotiated.version },
    lobby: { code: formatLobbyCode(lobby.code) ?? lobby.code, joinToken: lobby.joinToken ?? '', hostToken },
  };
  return { ok: true, value: reply };
};

export { lobbyOpen };
