/* @layer tests @kind test */
import { afterEach, describe, expect, test } from 'vitest';
import type { InstalledGame, Lobby } from '@archipelia/model';
import { startLobbyRig } from '../../src/testing';
import { toolsOf } from './admin-calls-kit';

const ENGINE = { id: 'ap-0.6.8', ap: '0.6.8', python: '3.12.0' };

const GAME = 'A Link to the Past';

const installed = [{ game: GAME, version: '1.2.3' } as InstalledGame];

const slot = (name: string, game = GAME) => ({ name, game, yaml: `name: ${name}\ngame: ${game}\n` });

let rig: Awaited<ReturnType<typeof startLobbyRig>> | undefined;

const start = async () => {
  rig = await startLobbyRig(toolsOf({ installed: () => Promise.resolve(installed) }));
  const lobby = (await rig.call('lobby.create', { name: 'Friday', engine: ENGINE })) as Lobby;
  return { rig, lobby };
};

const namesOf = (lobby: Lobby) => lobby.members.filter((member) => member.admission === 'approved').flatMap((member) => member.slots.map((entry) => entry.name));

afterEach(async () => {
  await rig?.stop();
  rig = undefined;
});

describe('K9 I-210: host.slot.add and host.slot.remove change one host slot at a time', { tags: ['critical'] }, () => {
  test('adds players one by one and keeps the earlier ones with the installed world version', async () => {
    const { rig: on, lobby } = await start();
    await on.call('host.slot.add', { lobbyId: lobby.id, displayName: 'Host', slots: [slot('Ana')] });
    const both = (await on.call('host.slot.add', { lobbyId: lobby.id, slots: [slot('Bob')] })) as Lobby;
    expect(namesOf(both)).toEqual(['Ana', 'Bob']);
    const host = both.members.find((member) => member.admission === 'approved');
    expect(host?.displayName).toBe('Host');
    expect(host?.slots.map((entry) => entry.worldVersion)).toEqual(['1.2.3', '1.2.3']);
  });

  test('removes one slot and keeps the others', async () => {
    const { rig: on, lobby } = await start();
    await on.call('host.slot.add', { lobbyId: lobby.id, slots: [slot('Ana'), slot('Bob')] });
    const left = (await on.call('host.slot.remove', { lobbyId: lobby.id, name: 'Ana' })) as Lobby;
    expect(namesOf(left)).toEqual(['Bob']);
    await expect(on.call('host.slot.remove', { lobbyId: lobby.id, name: 'Ana' })).rejects.toThrow('no slot named Ana');
  });

  test('refuses a duplicate name, a game that is not installed and a bad slot', async () => {
    const { rig: on, lobby } = await start();
    await on.call('host.slot.add', { lobbyId: lobby.id, slots: [slot('Ana')] });
    await expect(on.call('host.slot.add', { lobbyId: lobby.id, slots: [slot('Ana')] })).rejects.toThrow('slot name Ana');
    await expect(on.call('host.slot.add', { lobbyId: lobby.id, slots: [slot('Cy', 'Hades')] })).rejects.toThrow('Hades is not installed');
    await expect(on.call('host.slot.add', { lobbyId: lobby.id, slots: [slot('Di'), slot('Di')] })).rejects.toThrow('used twice');
    await expect(on.call('host.slot.add', { lobbyId: lobby.id, slots: [{ name: 'Ed', game: GAME }] })).rejects.toThrow('needs yaml');
    expect(namesOf((await on.call('lobby.get', { lobbyId: lobby.id })) as Lobby)).toEqual(['Ana']);
  });

  test('refuses any change once the lobby has started', async () => {
    const { rig: on, lobby } = await start();
    await on.call('host.slot.add', { lobbyId: lobby.id, slots: [slot('Ana')] });
    Object.assign((await on.service.get(lobby.id)) ?? {}, { phase: 'hosting' });
    await expect(on.call('host.slot.add', { lobbyId: lobby.id, slots: [slot('Bob')] })).rejects.toThrow('hosting');
    await expect(on.call('host.slot.remove', { lobbyId: lobby.id, name: 'Ana' })).rejects.toThrow('hosting');
  });
});
