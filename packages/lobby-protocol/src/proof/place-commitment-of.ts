/* @layer protocol @kind logic */
import { SIGNATURE_CONTEXT } from '../protocol/proof.constants';
import { canonicalJson } from './canonical-json';
import { hexOf } from './hex-of';
import type { PlaceSecret } from './place-commitment.type';

const placeCommitmentOf = async ({ round, member, place, salt }: PlaceSecret): Promise<string> => {
  const text = canonicalJson({ context: SIGNATURE_CONTEXT, type: 'place.commit', round, member, place, salt });
  return hexOf(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
};

export { placeCommitmentOf };
