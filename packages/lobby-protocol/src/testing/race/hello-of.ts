/* @layer testing @kind logic */
import type { PlayHello } from '../../messages/play-hello.type';
import { RACE_GAME } from './race.constants';

const helloOf = (joinToken: string, displayName: string, change: Partial<PlayHello> = {}): PlayHello => ({
  type: 'hello',
  seq: 1,
  protocol: { name: 'archipelia-lobby', versions: [2] },
  lobby: { joinToken },
  client: { id: 'relic-of-the-past', name: 'Relic of the Past', version: '0.22.0', platform: { os: 'windows', arch: 'x64' } },
  player: { displayName },
  game: RACE_GAME,
  buildCode: 'c44b2c1',
  capabilities: ['race.v1'],
  ...change,
});

export { helloOf };
