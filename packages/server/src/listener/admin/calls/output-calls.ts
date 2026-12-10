/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import type { AdminHandler } from '../admin.type';
import { adminParams } from '../admin-params';
import type { LobbyService } from '../../../lobby/lobby-service-api.type';
import { CHUNK_MAX } from './output/output.constants';
import { listOutputs } from './output/list-outputs';
import { readChunk } from './output/read-chunk';
import { readCount } from './output/read-count';

const lobbyOf = async (service: LobbyService, lobbyId: string): Promise<Lobby> => {
  const lobby = await service.get(lobbyId);
  if (!lobby) throw new Error(`no lobby has the id ${lobbyId}`);
  return lobby;
};

const outputCalls: Record<string, AdminHandler> = {
  'output.list': async ({ service, files }, request) => listOutputs(files, await lobbyOf(service, adminParams(request).text('lobbyId'))),
  'output.get': async ({ service, files }, request) => {
    const params = adminParams(request);
    const lobby = await lobbyOf(service, params.text('lobbyId'));
    return readChunk(files, lobby, {
      name: params.text('name'), offset: readCount(request, 'offset', 0), length: readCount(request, 'length', CHUNK_MAX),
    });
  },
};

export { outputCalls };
