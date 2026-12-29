/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { AccessSettings, LobbyOpen } from '../src';
import { validateMessage } from '../src';
import { createRaceServer } from '../src/testing';

const openRequest = (password?: string): LobbyOpen => ({
  type: 'lobby.open',
  seq: 1,
  protocol: { name: 'archipelia-lobby', versions: [2] },
  lobby: { name: 'Sunday race', play: 'race', room: 'self' },
  setup: { game: { id: 'relic-of-the-past', version: '0.22.0' }, play: 'race', options: [], facts: [] },
  access: password === undefined ? {} : { password },
});

const errorCodeOf = async (access: AccessSettings, password?: string): Promise<string> => {
  const client = createRaceServer({ access }).connect('203.0.113.9');
  client.send(openRequest(password));
  return (await client.next('error')).code;
};

describe('opening a lobby with lobby.open', { tags: ['critical'] }, () => {
  test('an allowed opener gets a code, a join token and a host token', async () => {
    const server = createRaceServer({ access: { mode: 'anybody', allow: [], deny: [] } });
    const client = server.connect('203.0.113.9');
    client.send(openRequest());
    const reply = await client.next('lobby.open.reply');
    expect(reply.re).toBe(1);
    expect(reply.lobby.code).toBe('RACE-0001');
    expect(reply.lobby.joinToken).not.toBe(reply.lobby.hostToken);
    expect(server.lobbies()[0]?.phase).toBe('open');
  });

  test('the default closed server refuses an opener that is not on its allow list', async () => {
    expect(await errorCodeOf({ mode: 'closed', allow: [], deny: [] })).toBe('open-refused');
  });

  test('a password server asks the password, then refuses a wrong one', async () => {
    const access: AccessSettings = { mode: 'password', password: 'swordfish', allow: [], deny: [] };
    expect(await errorCodeOf(access)).toBe('password-needed');
    expect(await errorCodeOf(access, 'trout')).toBe('password-wrong');
  });

  test('together in a self room breaks the lobby.open schema', () => {
    const request = { ...openRequest(), lobby: { name: 'Co-op', play: 'together', room: 'self' } };
    expect(validateMessage('c2s', request).length).toBeGreaterThan(0);
    expect(validateMessage('c2s', openRequest())).toEqual([]);
  });
});
