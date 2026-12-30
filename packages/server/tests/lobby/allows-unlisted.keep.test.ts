/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { allowsUnlisted } from '../../src/lobby/host/allows-unlisted';

describe('unlisted clients in a game lobby', { tags: ['critical'] }, () => {
  test('a race or a seek round takes unlisted clients in any room', () => {
    expect(allowsUnlisted({ play: 'race', room: 'archipelago' })).toBe(true);
    expect(allowsUnlisted({ play: 'seek', room: 'archipelago' })).toBe(true);
    expect(allowsUnlisted({ play: 'race', room: 'self' })).toBe(true);
  });

  test('playing together in an Archipelago room takes listed clients only', () => {
    expect(allowsUnlisted({ play: 'together', room: 'archipelago' })).toBe(false);
  });
});
