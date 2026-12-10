/* @layer protocol @kind logic */
import type { WorldProof } from '../../messages/hello.type';
import type { JoinWorldSpec } from './join.type';

const proofOf = (world: JoinWorldSpec): WorldProof => (world.attestation ? { method: 'github-attestation', bundle: world.attestation.bundle } : { method: 'none' });

export { proofOf };
