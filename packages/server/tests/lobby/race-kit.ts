/* @layer tests @kind test */
import type { PlayHello } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceClient } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import { createMemoryPair, createRaceClient } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import { createLobbyConnection } from '../../src/lobby/link/create-lobby-connection';
import { createRateLimiter } from '../../src/lobby/link/create-rate-limiter';
import type { startService } from './security-kit';

type Kit = Awaited<ReturnType<typeof startService>>;

const GAME = { id: 'relic-of-the-past', version: '0.22.0' };

const connect = (kit: Kit): RaceClient => {
  const [clientEnd, serverEnd] = createMemoryPair();
  createLobbyConnection({ protocol: kit.service.protocol, limiter: createRateLimiter(), transport: serverEnd, address: '10.0.0.9', limit: { bytes: 65536 }, log: () => undefined });
  return createRaceClient(clientEnd, 5000);
};

const helloOf = (joinToken: string, displayName: string, patch: Partial<PlayHello>): PlayHello => ({
  type: 'hello', seq: 1, protocol: { name: 'archipelia-lobby', versions: [1, 2] }, lobby: { joinToken },
  client: { id: 'relic-of-the-past', name: 'Relic of the Past', version: '0.22.0', platform: { os: 'windows', arch: 'x64' } },
  player: { displayName }, game: GAME, buildCode: `build-${displayName}`, capabilities: ['race.v1'], ...patch,
});

const phase = async (client: RaceClient, wanted: string): Promise<void> => {
  for (;;) if ((await client.next('lobby.state')).phase === wanted) return;
};

export { GAME, connect, helloOf, phase };
