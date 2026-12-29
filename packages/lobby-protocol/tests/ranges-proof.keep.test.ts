/* @layer tests @kind test */
import { createHash } from 'node:crypto';
import { describe, expect, test } from 'vitest';
import { rangesProofOf } from '../src';

const FILES: Record<string, Uint8Array> = {
  'resources/app.asar': new TextEncoder().encode('0123456789abcdef'),
  'archipelia.exe': new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]),
};

const challenge = {
  id: 'c1',
  nonce: 'n0nce',
  ranges: [
    { file: 'resources/app.asar', offset: 4, length: 6 },
    { file: 'archipelia.exe', offset: 0, length: 3 },
  ],
};

const readRange = (range: { file: string; offset: number; length: number }): Promise<Uint8Array> =>
  Promise.resolve((FILES[range.file] ?? new Uint8Array()).slice(range.offset, range.offset + range.length));

describe('ranges build proof', { tags: ['critical'] }, () => {
  test('hashes the preamble, then each range header and its bytes, in order, as lowercase hex', async () => {
    const expected = createHash('sha256')
      .update('archipelia-lobby/2\nbuild.answer\nn0nce\nc1\n')
      .update('resources/app.asar\n4\n6\n')
      .update('456789')
      .update('archipelia.exe\n0\n3\n')
      .update(Buffer.from([1, 2, 3]))
      .digest('hex');
    expect(await rangesProofOf(challenge, readRange)).toBe(expected);
  });

  test('a range past the end of its file is refused', async () => {
    const past = { ...challenge, ranges: [{ file: 'archipelia.exe', offset: 6, length: 4 }] };
    await expect(rangesProofOf(past, readRange)).rejects.toThrow('short read');
  });
});
