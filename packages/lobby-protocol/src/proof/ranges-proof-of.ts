/* @layer protocol @kind logic */
import { SIGNATURE_CONTEXT } from '../protocol/proof.constants';
import type { RangesChallenge, ReadRange } from './ranges-proof.type';

const hexOf = (digest: ArrayBuffer): string =>
  Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');

const joinBytes = (parts: Uint8Array[]): Uint8Array<ArrayBuffer> => {
  const total = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let at = 0;
  for (const part of parts) {
    total.set(part, at);
    at += part.length;
  }
  return total;
};

const rangesProofOf = async (challenge: RangesChallenge, readRange: ReadRange): Promise<string> => {
  const encoder = new TextEncoder();
  const parts: Uint8Array[] = [encoder.encode(`${SIGNATURE_CONTEXT}\nbuild.answer\n${challenge.nonce}\n${challenge.id}\n`)];
  for (const range of challenge.ranges) {
    const bytes = await readRange(range);
    if (bytes.length !== range.length) throw new Error(`short read in ${range.file} at ${range.offset}`);
    parts.push(encoder.encode(`${range.file}\n${range.offset}\n${range.length}\n`), bytes);
  }
  return hexOf(await crypto.subtle.digest('SHA-256', joinBytes(parts)));
};

export { rangesProofOf };
