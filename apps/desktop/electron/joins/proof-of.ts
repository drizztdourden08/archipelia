/* @layer electron-main @kind logic */
import type { WorldProof } from '@drizztdourden08/archipelia-lobby-protocol';
import type { JoinWorld } from './joins.type';

const proofOf = (world: JoinWorld): WorldProof => (world.attestation ? { method: 'github-attestation', bundle: world.attestation.bundle } : { method: 'none' });

export { proofOf };
