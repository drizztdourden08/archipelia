/* @layer tests @kind test */
import { generateKeyPairSync, sign } from 'node:crypto';
import { describe, expect, test } from 'vitest';
import type { PlayHello, RaceReport } from '../src';
import type { RaceClient } from '../src/testing';
import { identityTextOf, signedTextOf } from '../src';
import { createRaceServer } from '../src/testing';

const GAME = { id: 'relic-of-the-past', version: '0.22.0' };

const helloOf = (joinToken: string, displayName: string, change: Partial<PlayHello> = {}): PlayHello => ({
  type: 'hello',
  seq: 1,
  protocol: { name: 'archipelia-lobby', versions: [2] },
  lobby: { joinToken },
  client: { id: 'relic-of-the-past', name: 'Relic of the Past', version: '0.22.0', platform: { os: 'windows', arch: 'x64' } },
  player: { displayName },
  game: GAME,
  buildCode: 'c44b2c1',
  capabilities: ['race.v1'],
  ...change,
});

const phase = async (client: RaceClient, wanted: string): Promise<void> => {
  for (;;) if ((await client.next('lobby.state')).phase === wanted) return;
};

const keyPair = () => {
  const { publicKey, privateKey } = generateKeyPairSync('ed25519');
  const x = publicKey.export({ format: 'jwk' }).x ?? '';
  const signText = (text: string) => sign(null, Buffer.from(text, 'utf8'), privateKey).toString('base64url');
  return { x, signText };
};

const openRace = async (host: RaceClient) => {
  host.send({
    type: 'lobby.open',
    seq: 1,
    protocol: { name: 'archipelia-lobby', versions: [2] },
    lobby: { name: 'Sunday race', play: 'race', room: 'self' },
    setup: { game: GAME, play: 'race', options: [{ name: 'goal', value: 'any' }], facts: [] },
    access: {},
  });
  return (await host.next('lobby.open.reply')).lobby;
};

describe('a two-client race in a self room', { tags: ['critical'] }, () => {
  test('host and guest race, sign their reports and get places', async () => {
    let clock = 1000;
    const server = createRaceServer({ access: { mode: 'anybody', allow: [], deny: [] }, now: () => clock });
    const host = server.connect();
    const lobby = await openRace(host);
    host.send(helloOf(lobby.joinToken, 'Host', { host: lobby.hostToken }));
    expect((await host.next('welcome')).member.host).toBe(true);
    expect((await host.next('lobby.setup')).setup.options).toEqual([{ name: 'goal', value: 'any' }]);

    const guest = server.connect();
    const key = keyPair();
    guest.send(helloOf(lobby.joinToken, 'Guest', { identity: { alg: 'ed25519', publicKey: key.x } }));
    const welcome = await guest.next('welcome');
    const nonce = welcome.identity?.nonce ?? '';
    expect(welcome.member.host).toBe(false);
    guest.send({ type: 'identity.proof', seq: 2, signature: key.signText(identityTextOf(nonce, welcome.member.id)) });
    let counter = 0;
    const signed = (report: RaceReport): RaceReport => {
      counter += 1;
      const body = { ...report, counter };
      return { ...body, sig: key.signText(signedTextOf(body, nonce)) };
    };

    guest.send({ type: 'time.ping', seq: 3, sent: 990 });
    expect(await guest.next('time.pong')).toEqual({ type: 'time.pong', re: 3, sent: 990, server: 1000 });

    host.send({ type: 'race.begin', seq: 2, countdownMs: 0, visibility: 'all' });
    expect((await guest.next('race.start')).at).toBe(1000);
    await phase(guest, 'running');
    await phase(host, 'running');

    guest.send(signed({ type: 'race.report', at: 1500, kind: 'progress', progress: { values: [3], text: 'Forest' } }));
    const standings = await host.next('race.standings');
    expect(standings.rows.find((row) => row.displayName === 'Guest')?.progress?.values).toEqual([3]);

    clock = 9000;
    guest.send(signed({ type: 'race.report', at: 8990, kind: 'finished', timeMs: 7990, runHash: 'a'.repeat(64) }));
    host.send({ type: 'race.report', at: 8995, kind: 'finished', timeMs: 7995, runHash: 'b'.repeat(64) });
    const results = await guest.next('race.results');
    expect(results.rows.map((row) => [row.displayName, row.place])).toEqual([['Guest', 1], ['Host', 2]]);
    expect(results.rows[0]?.arrivedAt).toBe(9000);
  });

  test('an unsigned race message from a member with a key is refused', async () => {
    const server = createRaceServer({ access: { mode: 'anybody', allow: [], deny: [] } });
    const host = server.connect();
    const lobby = await openRace(host);
    const guest = server.connect();
    guest.send(helloOf(lobby.joinToken, 'Guest', { identity: { alg: 'ed25519', publicKey: keyPair().x } }));
    await guest.next('welcome');
    guest.send({ type: 'race.report', at: 1, kind: 'ready', ready: true });
    expect((await guest.next('error')).code).toBe('auth-failed');
  });
});
