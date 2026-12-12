/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { Lobby } from '@archipelia/model';
import { roomPassword } from '../../src/lobby/start/room-password';

const lobbyWith = (passwordRef?: string) => ({ options: { server: { passwordRef } } }) as unknown as Lobby;

describe('K1 I-229 a lobby room has a password only when the owner set one', { tags: ['critical'] }, () => {
  test('no owner password gives no password', () => {
    expect(roomPassword(lobbyWith())).toBeUndefined();
    expect(roomPassword(lobbyWith(''))).toBeUndefined();
  });

  test('an owner password is kept', () => {
    expect(roomPassword(lobbyWith('room-password-sunday'))).toBe('room-password-sunday');
  });
});
