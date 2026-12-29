/* @layer electron-main @kind logic */
import type { AdminLobby, EngineOverview, MemberYaml, SessionEngine } from '@archipelia/model';
import type { LobbyAccess, LobbyAccessPatch, LobbyRequest, LobbyServerView, ServerInfo } from '../../src/lobbies/lobbies.type';
import { LOBBY_REQUESTS } from '../../src/lobbies/lobbies.constants';
import type { AdminChannel } from './lobbies.type';
import { readLobbyAccess } from './read-lobby-access';

const engineOf = (overview: EngineOverview): SessionEngine | undefined =>
  overview.active ? { id: overview.active.id, ap: overview.active.ap, python: overview.active.python } : undefined;

const createLobbyOps = (channel: AdminChannel) => ({
  list: async (): Promise<AdminLobby[]> => (await channel.call('lobby.list')) as AdminLobby[],
  act: async ({ type, params }: LobbyRequest): Promise<AdminLobby> => {
    if (!LOBBY_REQUESTS.includes(type)) throw new Error(`The request ${String(type)} is not a lobby request.`);
    return (await channel.call(type, params)) as AdminLobby;
  },
  yaml: async (lobbyId: string, memberId: string): Promise<MemberYaml> => (await channel.call('member.yaml', { lobbyId, memberId })) as MemberYaml,
  access: async (): Promise<LobbyAccess> => readLobbyAccess(await channel.call('access.get')),
  setAccess: async (patch: LobbyAccessPatch): Promise<LobbyAccess> => readLobbyAccess(await channel.call('access.set', patch)),
  view: async (): Promise<LobbyServerView> => {
    const info = (await channel.call('server.info')) as ServerInfo;
    const engine = engineOf((await channel.call('engine.list')) as EngineOverview);
    return engine ? { info, engine } : { info };
  },
});

export { createLobbyOps };
