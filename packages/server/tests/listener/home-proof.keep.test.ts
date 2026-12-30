/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { homeProof } from '../../src/listener/home/home-proof';

const SALT = Buffer.from('000102030405060708090a0b0c0d0e0f', 'hex');

describe('I-274 the proof of a home certificate', { tags: ['critical'] }, () => {
  test('is the one a client works out from the lobby code and the fingerprint', async () => {
    expect(await homeProof('K7QM4XT2', SALT, 'ab'.repeat(32))).toBe('ad3b32e53fae2cc3aaebc5984d9e5a8311d7a58f3477ad91180eddc75c855534');
  });
});
