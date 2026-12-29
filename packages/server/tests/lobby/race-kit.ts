/* @layer tests @kind test */
import type { PlayHello } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceClient } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import { createMemoryPair, createRaceClient, helloOf as raceHelloOf } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import { createLobbyConnection } from '../../src/lobby/link/create-lobby-connection';
import { createRateLimiter } from '../../src/lobby/link/create-rate-limiter';
import type { startService } from './security-kit';

type Kit = Awaited<ReturnType<typeof startService>>;

const connect = (kit: Kit): RaceClient => {
  const [clientEnd, serverEnd] = createMemoryPair();
  createLobbyConnection({ protocol: kit.service.protocol, limiter: createRateLimiter(), transport: serverEnd, address: '10.0.0.9', limit: { bytes: 65536 }, log: () => undefined });
  return createRaceClient(clientEnd, 5000);
};

const helloOf = (joinToken: string, displayName: string, patch: Partial<PlayHello>): PlayHello =>
  raceHelloOf(joinToken, displayName, { protocol: { name: 'archipelia-lobby', versions: [1, 2] }, buildCode: `build-${displayName}`, ...patch });

export { connect, helloOf };
