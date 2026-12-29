/* @layer protocol @kind logic */
import { SIGNATURE_CONTEXT } from '../protocol/proof.constants';
import { canonicalJson } from './canonical-json';

const signedTextOf = (message: { type: string; sig?: string }, nonce: string): string => {
  const body = Object.fromEntries(Object.entries(message).filter(([key]) => key !== 'sig'));
  return [SIGNATURE_CONTEXT, message.type, nonce, canonicalJson(body)].join('\n');
};

export { signedTextOf };
