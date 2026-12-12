/* @layer tests @kind helper */
import type { LobbyRoom } from '@archipelia/model';
import type { LobbyServiceDeps } from '../../src/lobby/lobby-service.type';
import { createLobbyService } from '../../src/lobby/create-lobby-service';
import { fakeTrust, testDeps } from '../../src/testing';
import type { startService } from './security-kit';

type Kit = Awaited<ReturnType<typeof startService>>;
type Runner = ReturnType<typeof testDeps>['runner'];

const ROOM: Omit<LobbyRoom, 'state'> = { seed: '1', zip: 'z', host: 'h', port: 1, tls: 'no', files: [] };

const runnerService = (kit: Kit, runner: Partial<Runner>, extra: Partial<LobbyServiceDeps> = {}) => {
  const base = testDeps({ store: kit.store, output: kit.domains.domain('sessions'), root: kit.dataDir, trust: fakeTrust('active'), run: () => Promise.reject(new Error('none')) });
  return createLobbyService({ ...base, ...extra, runner: { ...base.runner, ...runner } });
};

export { ROOM, runnerService };
