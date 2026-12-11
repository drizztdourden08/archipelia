/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { roomBinding } from '../../src/core/room-binding';

const network = (automation: boolean) => ({ automation, lanHost: () => '192.168.1.20' });

describe('K1 where the room of a lobby binds', { tags: ['critical'] }, () => {
  test('a private lobby server hosts its room on the loopback only, and advertises it', () => {
    const binding = roomBinding('off', network(false));
    expect(binding.bindHost).toBe('127.0.0.1');
    expect(binding.advertiseHost()).toBe('127.0.0.1');
  });

  test('a lobby server on the network or the internet hosts its room on every interface', () => {
    for (const mode of ['lan', 'lan-and-internet'] as const) {
      const binding = roomBinding(mode, network(false));
      expect(binding.bindHost).toBe('0.0.0.0');
      expect(binding.advertiseHost()).toBe('192.168.1.20');
    }
  });

  test('a public host replaces the machine address in the room address, but never the loopback', () => {
    const published = { ...network(false), publicHost: 'play.example.org' };
    expect(roomBinding('lan', published).advertiseHost()).toBe('play.example.org');
    expect(roomBinding('off', published).advertiseHost()).toBe('127.0.0.1');
  });

  test('an automated launch keeps the loopback in every mode', () => {
    expect(roomBinding('lan', network(true)).bindHost).toBe('127.0.0.1');
  });
});
