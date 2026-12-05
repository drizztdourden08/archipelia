/* @layer tests @kind helper */
import { createLobbyService } from '../../src/lobby/create-lobby-service';
import { fakeTrust, testDeps } from '../../src/testing';
import type { startService } from './security-kit';

type Kit = Awaited<ReturnType<typeof startService>>;
type Runner = ReturnType<typeof testDeps>['runner'];

const ROOM = { seed: '1', zip: 'z', host: 'h', port: 1, tls: 'no', files: [] } as const;

const runnerService = (kit: Kit, runner: Partial<Runner>) => {
  const base = testDeps({ store: kit.store, output: kit.domains.domain('sessions'), root: kit.dataDir, trust: fakeTrust('active'), run: () => Promise.reject(new Error('none')) });
  return createLobbyService({ ...base, runner: { ...base.runner, ...runner } });
};

export { ROOM, runnerService };
