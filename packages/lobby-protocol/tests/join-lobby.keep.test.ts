/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { joinAddress, parseInvite } from '../src';
import { clientInfo, joinLobby, sha256Hex } from '../src/node';
import type { JoinEvent, SocketTransport } from '../src/node';
import { createMemoryPair } from '../src/testing';

const PATCH = new TextEncoder().encode('patch');
const YAML = new TextEncoder().encode('name: Cy\ngame: Quest\n');
const LIMITS = { maxMessageBytes: 1048576, chunkBytes: 262144, maxWorldBytes: 67108864, maxYamlBytes: 262144, maxMemberBytes: 134217728 };
const PROTOCOL = { name: 'archipelia-lobby', version: 1 };
const SERVER = { name: 'Archipelia', version: '1.0.0' };
const MEMBER_TOKEN = 'a'.repeat(43);

type Sent = Record<string, unknown>;

const fakeHost = (open: boolean, worlds: Sent[] = []) => {
  const [client, host] = createMemoryPair();
  const seen: string[] = [];
  const reply = (message: Sent, seq: unknown) => host.send(JSON.stringify({ ...message, re: seq }));
  const lobby = { name: 'Friday seed', engine: { ap: '0.6.8' }, phase: 'open', joinable: open, admission: 'open', allowUnlisted: true };
  const handlers: Record<string, (message: Sent) => void> = {
    'lobby.info': (message) => reply({ type: 'lobby.info.reply', protocol: PROTOCOL, server: SERVER, lobby: { ...lobby, worlds, requires: { capabilities: ['slots.yaml'] } }, limits: LIMITS }, message.seq),
    hello: (message) => {
      const slots = message.slots as { yaml: { sha256: string } }[];
      const welcomeLobby = { id: 'L1', name: lobby.name, engine: lobby.engine, admission: 'open', allowUnlisted: true, phase: 'open' };
      reply({ type: 'welcome', protocol: PROTOCOL, server: SERVER, lobby: welcomeLobby, member: { id: 'm1', token: MEMBER_TOKEN, admission: 'approved', trust: 'verified' }, need: slots.map((slot) => slot.yaml.sha256), limits: LIMITS }, message.seq);
    },
    'upload.begin': (message) => reply({ type: 'upload.ready', sha256: message.sha256, offset: 0 }, message.seq),
    'upload.chunk': (message) => host.send(JSON.stringify({ type: 'upload.done', sha256: message.sha256, ok: true })),
    ready: () => {
      const file = { fileId: 'f_1', name: 'Cy.aptest', size: PATCH.length, sha256: sha256Hex(PATCH) };
      host.send(JSON.stringify({ type: 'lobby.started', seed: '77', engine: lobby.engine, room: { address: 'room.example:38281', host: 'room.example', port: 38281, tls: 'no', password: 'pw' }, slots: [{ name: 'Cy', game: 'Quest', team: 0, files: [file] }] }));
    },
    'file.get': (message) => {
      host.send(JSON.stringify({ type: 'file.chunk', re: message.seq, fileId: 'f_1', offset: 0, data: Buffer.from(PATCH).toString('base64') }));
      host.send(JSON.stringify({ type: 'file.done', re: message.seq, fileId: 'f_1', sha256: sha256Hex(PATCH) }));
    },
    leave: () => undefined,
  };
  host.listen((event) => {
    if (event.kind !== 'text') return;
    const message = JSON.parse(event.text) as Sent;
    seen.push(String(message.type));
    handlers[String(message.type)]?.(message);
  });
  const socket: SocketTransport = { ...client, ping: () => undefined, heardAt: () => Date.now(), drained: () => Promise.resolve() };
  return { socket, seen };
};

const spec = { code: 'K7QM4XT2', displayName: 'Cy', slots: [{ name: 'Cy', game: 'Quest', yaml: { sha256: sha256Hex(YAML), size: YAML.length } }], worlds: [] };
const uploads = [{ sha256: sha256Hex(YAML), kind: 'yaml' as const, bytes: () => Promise.resolve(YAML) }];

describe('J1 a player joins a lobby from a terminal', { tags: ['critical'] }, () => {
  test('it sends the YAML, waits for the seed and takes the patch file', async () => {
    const { socket, seen } = fakeHost(true);
    const events: JoinEvent[] = [];
    const outcome = await joinLobby({ transport: socket, spec, uploads, client: clientInfo('archipelia-server', '1.0.0'), onEvent: (event) => events.push(event) });
    expect(seen).toEqual(['lobby.info', 'hello', 'upload.begin', 'upload.chunk', 'ready', 'file.get']);
    expect(events.map((event) => event.event)).toEqual(['connected', 'welcome', 'uploaded', 'started', 'file']);
    expect(outcome.started.room).toMatchObject({ address: 'room.example:38281', password: 'pw' });
    expect(outcome.files).toEqual([{ slot: 'Cy', name: 'Cy.aptest', size: PATCH.length, bytes: PATCH }]);
  });

  test('a lobby that is not open stops the join with its own words', async () => {
    const { socket } = fakeHost(false);
    await expect(joinLobby({ transport: socket, spec, uploads, client: clientInfo('archipelia-server', '1.0.0'), onEvent: () => undefined }))
      .rejects.toThrow('does not take new players');
  });

  test('a reply the client cannot read fails the request at once', async () => {
    const { socket } = fakeHost(true, [{ game: 'Quest', worldVersion: 'unknown' }]);
    const started = Date.now();
    await expect(joinLobby({ transport: socket, spec, uploads, client: clientInfo('archipelia-server', '1.0.0'), onEvent: () => undefined }))
      .rejects.toThrow('The server sent a reply this client cannot read');
    expect(Date.now() - started).toBeLessThan(5000);
  });

  test('an abort sends leave and ends the join', async () => {
    const { socket, seen } = fakeHost(true);
    const stop = new AbortController();
    const join = joinLobby({ transport: socket, spec, uploads: [], client: clientInfo('archipelia-server', '1.0.0'), onEvent: (event) => { if (event.event === 'welcome') stop.abort(); }, signal: stop.signal });
    await expect(join).rejects.toThrow();
    expect(seen).toContain('leave');
  });
});

describe('J2 an invite link or an address names the lobby', { tags: ['critical'] }, () => {
  test('an invite holds the address and the code', () => {
    expect(parseInvite('wss://play.example.com:38290/k7qm-4xt2')).toEqual({ address: 'wss://play.example.com:38290', code: 'K7QM4XT2' });
    expect(parseInvite('ws://192.168.1.20:38290/?code=K7QM-4XT2')).toEqual({ address: 'ws://192.168.1.20:38290', code: 'K7QM4XT2' });
    expect(parseInvite('192.168.1.20:38290')).toBeNull();
  });

  test('a public address needs wss and a private one may use ws', () => {
    expect(joinAddress('192.168.1.20:38290')).toMatchObject({ target: { secure: false, host: '192.168.1.20', port: 38290 } });
    expect(joinAddress('ws://play.example.com:38290')).toHaveProperty('problem');
  });
});
