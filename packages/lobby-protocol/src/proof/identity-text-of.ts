/* @layer protocol @kind logic */
import { SIGNATURE_CONTEXT } from '../protocol/proof.constants';

const identityTextOf = (nonce: string, member: string): string =>
  [SIGNATURE_CONTEXT, 'identity.proof', nonce, member].join('\n');

export { identityTextOf };
