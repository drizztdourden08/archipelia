/* @layer protocol @kind logic */
import { PROTOCOL_NAME, REQUIRED_CAPABILITY, SUPPORTED_PROTOCOL_VERSIONS, WORLD_CAPABILITY } from '../../protocol/protocol.constants';
import type { ClientInfo, Hello } from '../../messages/hello.type';
import { helloClient } from './hello-client';
import type { JoinSpec } from './join.type';
import { proofOf } from './proof-of';

const helloOf = (spec: JoinSpec, client: ClientInfo, ap: string): Omit<Hello, 'seq'> => ({
  type: 'hello',
  protocol: { name: PROTOCOL_NAME, versions: SUPPORTED_PROTOCOL_VERSIONS },
  lobby: { code: spec.code },
  resume: spec.token ?? null,
  client: helloClient(spec, client),
  player: { displayName: spec.displayName },
  archipelago: { version: ap },
  capabilities: spec.worlds.length > 0 ? [REQUIRED_CAPABILITY, WORLD_CAPABILITY] : [REQUIRED_CAPABILITY],
  worlds: spec.worlds.map((world) => ({ game: world.game, module: world.module, worldVersion: world.worldVersion, sha256: world.sha256, size: world.size, proof: proofOf(world) })),
  slots: spec.slots,
});

export { helloOf };
