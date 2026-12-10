/* @layer tests @kind test */
import { zipSync } from 'fflate';
import { afterEach, describe, expect, test } from 'vitest';
import type { Lobby } from '@archipelia/model';
import { startLobbyRig } from '../../src/testing';

const ENGINE = { id: 'ap-0.6.8', ap: '0.6.8', python: '3.12.0' };

const ROOM = {
  seed: '1', zip: 'AP_1.zip', host: 'h', port: 1, tls: 'no', state: 'stopped',
  files: [{ fileId: 'f_1', slot: 'Ana', name: 'Ana.apz', entry: 'AP_1_P1_Ana.apz', size: 3, sha256: 'x' }],
} as const;

let rig: Awaited<ReturnType<typeof startLobbyRig>> | undefined;

const generated = async () => {
  rig = await startLobbyRig();
  const lobby = (await rig.call('lobby.create', { name: 'Friday', engine: ENGINE })) as Lobby;
  Object.assign((await rig.service.get(lobby.id)) ?? {}, { phase: 'hosting', sessionId: 's1', room: ROOM });
  const { output } = rig;
  await output.writeBytes('s1/output/AP_1.zip', zipSync({ 'AP_1_P1_Ana.apz': new Uint8Array([7, 8, 9]) }));
  await output.writeText('s1/output/AP_1_Spoiler.txt', 'spoiler');
  await output.writeBytes('s1/output/AP_1.apsave', new Uint8Array(2 * 1024 * 1024).fill(1));
  await output.writeText('s1/generate.log', 'generated');
  return { on: rig, lobbyId: lobby.id };
};

afterEach(async () => {
  await rig?.stop();
  rig = undefined;
});

describe('K9 I-210: output.list and output.get serve a generated lobby', { tags: ['critical'] }, () => {
  test('lists the zip, spoiler, logs that exist, the save and the slot files', async () => {
    const { on, lobbyId } = await generated();
    const { files } = (await on.call('output.list', { lobbyId })) as { files: { name: string; kind: string; size: number; slot?: string }[] };
    expect(files.map((file) => [file.kind, file.name])).toEqual([
      ['zip', 'AP_1.zip'], ['spoiler', 'AP_1_Spoiler.txt'], ['generate-log', 'generate.log'], ['save', 'AP_1.apsave'], ['slot', 'slots/Ana/Ana.apz'],
    ]);
    expect(files.find((file) => file.kind === 'slot')).toMatchObject({ slot: 'Ana', size: 3 });
  });

  test('reads a file in chunks of at most 1 MiB until done', async () => {
    const { on, lobbyId } = await generated();
    const first = (await on.call('output.get', { lobbyId, name: 'AP_1.apsave', length: 9 * 1024 * 1024 })) as { data: string; offset: number; size: number; done: boolean };
    expect(Buffer.from(first.data, 'base64').length).toBe(1024 * 1024);
    expect(first).toMatchObject({ offset: 0, size: 2 * 1024 * 1024, done: false });
    const last = (await on.call('output.get', { lobbyId, name: 'AP_1.apsave', offset: 1024 * 1024 })) as { data: string; done: boolean };
    expect(Buffer.from(last.data, 'base64').length).toBe(1024 * 1024);
    expect(last.done).toBe(true);
    const slotFile = (await on.call('output.get', { lobbyId, name: 'slots/Ana/Ana.apz' })) as { data: string };
    expect([...Buffer.from(slotFile.data, 'base64')]).toEqual([7, 8, 9]);
  });

  test('serves only names it listed', async () => {
    const { on, lobbyId } = await generated();
    for (const name of ['../s1/generate.log', 'AP_1.zip/../AP_1.apsave', 'server.log', 'slots/Bob/Ana.apz', '/etc/passwd']) {
      await expect(on.call('output.get', { lobbyId, name })).rejects.toThrow('no output named');
    }
    await expect(on.call('output.get', { lobbyId, name: 'AP_1.zip', offset: -1 })).rejects.toThrow('whole number');
  });

  test('refuses a lobby that has not generated', async () => {
    rig = await startLobbyRig();
    const fresh = (await rig.call('lobby.create', { name: 'Empty', engine: ENGINE })) as Lobby;
    await expect(rig.call('output.list', { lobbyId: fresh.id })).rejects.toThrow('has not generated');
  });
});
