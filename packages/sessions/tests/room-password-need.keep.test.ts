/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { roomPasswordNeed } from '../src/live-room';
import type { PasswordView } from '../src/live-room';

const idle: PasswordView = { sessionId: null, phase: 'idle', passwordRequired: false };

describe('K1 roomPasswordNeed', { tags: ['critical'] }, () => {
  test('a room without a password never asks for one', () => {
    expect(roomPasswordNeed({ sessionId: 's1', phase: 'live', passwordRequired: false }, 's1')).toBe('none');
    expect(roomPasswordNeed({ sessionId: 's1', phase: 'connecting', passwordRequired: false }, 's1')).toBe('none');
    expect(roomPasswordNeed({ sessionId: 's1', phase: 'failed', passwordRequired: false }, 's1')).toBe('none');
  });

  test('a password that was given is set, not missing', () => {
    expect(roomPasswordNeed({ sessionId: 's1', phase: 'live', passwordRequired: true }, 's1')).toBe('given');
  });

  test('a refused password asks for one', () => {
    expect(roomPasswordNeed({ sessionId: 's1', phase: 'failed', passwordRequired: true, passwordRefused: true }, 's1')).toBe('ask');
    expect(roomPasswordNeed({ sessionId: 's2', phase: 'failed', passwordRequired: true, passwordRefused: true }, 's1')).toBe('none');
  });

  test('another session needing a password does not make this one need it', () => {
    expect(roomPasswordNeed({ sessionId: 's2', phase: 'live', passwordRequired: true }, 's1')).toBe('none');
    expect(roomPasswordNeed(idle, 's1')).toBe('none');
    expect(roomPasswordNeed({ sessionId: 's1', phase: 'live', passwordRequired: true }, null)).toBe('none');
  });
});
