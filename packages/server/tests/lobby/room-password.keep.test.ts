/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { roomPassword } from '../../src/lobby/start/room-password';

describe('K1 I-229 a lobby room has a password only when the owner set one', { tags: ['critical'] }, () => {
  test('no owner password gives no password', () => {
    expect(roomPassword({})).toBeUndefined();
    expect(roomPassword({ passwordRef: '' })).toBeUndefined();
  });

  test('an owner password is kept', () => {
    expect(roomPassword({ passwordRef: 'room-password-sunday' })).toBe('room-password-sunday');
  });
});
