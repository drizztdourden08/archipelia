/* @layer tests @kind test */
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AdminLobby, AdminLobbyMember, LobbyPhase, LobbyRoom, MemberAdmission } from '@archipelia/model';
import type { AdminClient, AdminHandler } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { getFile } from '../../server/cli/commands/files/get-file';
import { sendRoomLine } from '../../server/cli/commands/room/send-room-line';
import { waitForRoom } from '../../server/cli/commands/room/wait-for-room';
import { describeChange } from '../../server/cli/commands/watch/describe-change';
import { watchLobby } from '../../server/cli/commands/watch/watch-lobby';
import { lobby as fixtureLobby, member as fixtureMember } from '../lobbies/lobby-fixtures';
import { fakeAdminClient } from './support/fake-admin-client';

type Call = { type: string; params: Record<string, unknown> };

const ENTRIES = [
  { name: 'AP_1.zip', kind: 'zip', size: 5 },
  { name: 'AP_1_Spoiler.txt', kind: 'spoiler', size: 5 },
  { name: 'generate.log', kind: 'generate-log', size: 5 },
  { name: 'slot-files/Ann/Ann.apz5', kind: 'slot', size: 5, slot: 'Ann' },
  { name: 'slot-files/Bob/Bob.apz5', kind: 'slot', size: 5, slot: 'Bob' },
];

const room = (patch: Partial<LobbyRoom> = {}): LobbyRoom => ({ seed: 's', zip: 'z', host: 'h', port: 1, tls: 'no', files: [], state: 'hosting', ...patch });

const lobby = (phase: LobbyPhase, patch: Partial<AdminLobby> = {}): AdminLobby => fixtureLobby({ id: 'L1', name: 'Night', phase, members: [], worlds: [], ...patch });

const member = (id: string, name: string, admission: MemberAdmission): AdminLobbyMember => fixtureMember({ id, displayName: name, admission, slots: [] });

const fakeClient = (): { client: AdminClient; calls: Call[]; emit: (type: string, message: Record<string, unknown>) => void } => {
  const calls: Call[] = [];
  const handlers = new Map<string, Set<AdminHandler>>();
  const client = fakeAdminClient(
    (type, params = {}) => {
      calls.push({ type, params });
      if (type === 'output.list') return Promise.resolve({ files: ENTRIES });
      if (type === 'output.get') return Promise.resolve({ data: Buffer.from('hello').toString('base64'), offset: 0, size: 5, done: true });
      if (type === 'lobby.get') return Promise.resolve(lobby('open'));
      return Promise.resolve({ ok: true });
    },
    (type, handler) => {
      handlers.set(type, (handlers.get(type) ?? new Set()).add(handler));
      return () => handlers.get(type)?.delete(handler) ?? false;
    },
  );
  return { client, calls, emit: (type, message) => handlers.get(type)?.forEach((handler) => handler({ type, ...message })) };
};

let dir = '';

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'archipelia-files-'));
});

afterEach(async () => {
  await rm(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

describe('K4 files get', { tags: ['critical'] }, () => {
  test('picks the file by kind and by slot and downloads it to the chosen path', async () => {
    const { client, calls } = fakeClient();
    const out = join(dir, 'spoiler.txt');
    const done = await getFile(client, 'L1', { kind: 'spoiler', out, overwrite: false });
    expect(done).toMatchObject({ name: 'AP_1_Spoiler.txt', path: out, bytes: 5 });
    expect(await readFile(out, 'utf8')).toBe('hello');
    await getFile(client, 'L1', { kind: 'slot', slot: 'Bob', out: join(dir, 'bob.apz5'), overwrite: false });
    expect(calls.filter((call) => call.type === 'output.get').map((call) => call.params.name)).toEqual(['AP_1_Spoiler.txt', 'slot-files/Bob/Bob.apz5']);
  });

  test('refuses an unknown kind, a missing slot name and an unknown slot', async () => {
    const { client } = fakeClient();
    await expect(getFile(client, 'L1', { kind: 'nope', out: join(dir, 'x'), overwrite: false })).rejects.toThrow('Unknown file kind');
    await expect(getFile(client, 'L1', { kind: 'slot', out: join(dir, 'x'), overwrite: false })).rejects.toThrow('Name the slot');
    await expect(getFile(client, 'L1', { kind: 'slot', slot: 'Zed', out: join(dir, 'x'), overwrite: false })).rejects.toThrow('no slot file for the slot Zed');
    await expect(getFile(client, 'L1', { kind: 'save', out: join(dir, 'x'), overwrite: false })).rejects.toThrow('no save file');
  });

  test('refuses to overwrite a file unless told to', async () => {
    const { client } = fakeClient();
    const out = join(dir, 'AP_1.zip');
    await writeFile(out, 'old');
    await expect(getFile(client, 'L1', { kind: 'zip', out, overwrite: false })).rejects.toThrow('--yes');
    expect(await readFile(out, 'utf8')).toBe('old');
    await getFile(client, 'L1', { kind: 'zip', out, overwrite: true });
    expect(await readFile(out, 'utf8')).toBe('hello');
  });
});

describe('K5 room send', { tags: ['critical'] }, () => {
  test('sends the line to the lobby as a room command', async () => {
    const { client, calls } = fakeClient();
    await sendRoomLine(client, 'L1', '/release Ann');
    expect(calls).toEqual([{ type: 'room.command', params: { lobbyId: 'L1', line: '/release Ann' } }]);
  });
});

describe('K7 room start waits for the room', { tags: ['critical'] }, () => {
  test('resolves with the lobby once it is hosting, and ignores other lobbies and earlier phases', async () => {
    const { client, emit } = fakeClient();
    const waiting = waitForRoom(client, 'L1', 5000);
    emit('lobby.detail', { lobby: lobby('generating') });
    emit('lobby.detail', { lobby: lobby('hosting', { id: 'L2', room: room() }) });
    emit('lobby.detail', { lobby: lobby('hosting', { room: room() }) });
    expect((await waiting.done)?.phase).toBe('hosting');
  });

  test('resolves on failure and gives null on timeout', async () => {
    const { client, emit } = fakeClient();
    const failing = waitForRoom(client, 'L1', 5000);
    emit('lobby.detail', { lobby: lobby('failed', { failure: { stage: 'generate', message: 'no' } }) });
    expect((await failing.done)?.phase).toBe('failed');
    expect(await waitForRoom(client, 'L1', 10).done).toBeNull();
  });
});

describe('K6 watch lines', { tags: ['critical'] }, () => {
  test('describes the phase, the members and the room', () => {
    const before = lobby('open', { members: [member('a', 'Ann', 'approved'), member('b', 'Bob', 'approved')] });
    const after = lobby('hosting', {
      members: [member('a', 'Ann', 'approved'), member('c', 'Cy', 'pending')],
      room: room({ host: 'h.example', port: 38281 }),
    });
    expect(describeChange(before, after)).toEqual([
      'phase changed from open to hosting', 'Cy joined', 'Cy is waiting for approval', 'Bob left', 'room is up at h.example:38281',
    ]);
    expect(describeChange(after, lobby('hosting', { members: after.members, room: room({ host: 'h.example', port: 38281, state: 'stopped' }) }))).toEqual(['room is down']);
    expect(describeChange(after, after)).toEqual([]);
  });

  test('prints a line per change as JSON or text and signals when the lobby closes', async () => {
    const { client, emit } = fakeClient();
    const out: string[] = [];
    let closed = false;
    const off = await watchLobby(client, { id: 'L1', name: 'Night' }, { json: false, out: (line) => out.push(line) }, () => {
      closed = true;
    });
    emit('lobby.detail', { lobby: lobby('open', { id: 'L2', members: [member('z', 'Zed', 'approved')] }) });
    emit('lobby.detail', { lobby: lobby('locked') });
    emit('lobby.detail', { lobby: lobby('closed') });
    off();
    expect(out).toEqual(['Watching Night (open).', 'phase changed from open to locked', 'phase changed from locked to closed']);
    expect(closed).toBe(true);
  });
});
