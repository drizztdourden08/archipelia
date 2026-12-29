/* @layer tests @kind test */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { describe, expect, test } from 'vitest';
import type { LobbyOpen, RaceForm, SetupOption } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Session, SessionPlayer, SessionTemplate } from '@archipelia/model';
import type { LobbyRun } from '@archipelia/sessions';
import { gameOpens } from './open-kit';
import { connect, helloOf } from './race-kit';
import { engine, startService } from './security-kit';

const fixtureOf = (name: string) =>
  readFileSync(createRequire(import.meta.url).resolve(`@drizztdourden08/archipelia-lobby-protocol/fixtures/worlds/relic-of-the-past.${name}.json`), 'utf8');

const apworld: Record<string, string> = { 'archipelago.json': JSON.stringify({ world_version: '0.5.0' }), 'data/options.json': fixtureOf('options') };

const apworldFile = (_folder: string, file: string) => Promise.resolve(Buffer.from(apworld[file] ?? '', 'utf8'));

const archipelagoRace = (form: RaceForm, options: SetupOption[] = [], seed = ''): LobbyOpen => {
  const open = gameOpens({ play: 'race', room: 'archipelago' });
  return { ...open, setup: { ...open.setup, form, seed, options, facts: [{ name: 'rom', value: 'a'.repeat(64) }] } };
};

const setPlayers = ({ players }: SessionTemplate) => players.flatMap((player: SessionPlayer) => (player.kind === 'set' ? [player] : []));

const playerNames = (template: SessionTemplate) => setPlayers(template).map((player) => player.name);

const startRig = async () => {
  const templates: SessionTemplate[] = [];
  const run = (template: SessionTemplate, lobby: LobbyRun): Promise<Session> => {
    templates.push(template);
    const id = `race-room-${templates.length}`;
    return Promise.resolve({
      id, snapshot: template, status: 'hosting', createdAt: 0, lobbyId: lobby.lobbyId, worlds: lobby.worlds, seed: `seed-${id}`,
      output: { zip: 'AP_race.zip', files: [], generateLog: '' }, endpoint: { host: '127.0.0.1', port: 38280 + templates.length },
    });
  };
  const worlds = () => Promise.resolve([JSON.parse(fixtureOf('world')) as unknown]);
  const kit = await startService({ run, deps: { activeEngine: () => Promise.resolve(engine), worlds, apworldFile } });
  await kit.service.access.set({ mode: 'anybody' });
  return { kit, templates };
};

const raceWithTwo = async (open: LobbyOpen) => {
  const { kit, templates } = await startRig();
  const host = connect(kit);
  host.send(open);
  const { lobby } = await host.next('lobby.open.reply');
  const archipelago = { version: engine.ap };
  host.send(helloOf(lobby.joinToken, 'Host', { host: lobby.hostToken, archipelago }));
  await host.next('welcome');
  const guest = connect(kit);
  guest.send(helloOf(lobby.joinToken, 'Guest', { archipelago }));
  await guest.next('welcome');
  host.send({ type: 'race.begin', seq: 2, countdownMs: 0, visibility: 'all' });
  const started = [await host.next('lobby.started'), await guest.next('lobby.started')];
  await guest.next('race.start');
  const stop = async () => {
    host.close();
    guest.close();
    await kit.stop();
  };
  return { templates, started, stop };
};

describe('I-265 an Archipelago race hosts its rooms from the world', { tags: ['critical'] }, () => {
  test('own copy runs one room per racer, same seed, one Racer slot each', async () => {
    const { templates, started, stop } = await raceWithTwo(archipelagoRace('own-copy', [], '4242'));
    expect(templates.map(playerNames)).toEqual([['Racer'], ['Racer']]);
    expect(templates.map((template) => template.generator.seed)).toEqual([4242, 4242]);
    expect(new Set(templates.map((template) => JSON.stringify(template.players))).size).toBe(1);
    expect(started.map((message) => message.room.port)).toEqual([38281, 38282]);
    await stop();
  });

  test('shared runs one room with a slot for each racer, with the options sent', async () => {
    const { templates, started, stop } = await raceWithTwo(archipelagoRace('shared', [{ name: 'goal', value: 'crystals' }]));
    expect(templates).toHaveLength(1);
    const players = templates[0] ? setPlayers(templates[0]) : [];
    expect(players.map((player) => [player.name, player.game])).toEqual([['Host', 'Relic of the Past'], ['Guest', 'Relic of the Past']]);
    const source = players[0]?.source;
    const yaml: unknown = source?.kind === 'yaml' ? JSON.parse(source.yaml) : null;
    expect(yaml).toEqual({ name: 'Host', game: 'Relic of the Past', 'Relic of the Past': { goal: 'crystals', pre_rolled: {} } });
    expect(started.map((message) => [message.room.port, message.slots[0]?.name])).toEqual([[38281, 'Host'], [38281, 'Guest']]);
    await stop();
  });

  test('a pre_rolled dict is written into each player file', async () => {
    const preRolled = { pondDemands: [1, 2, 3], shopPrices: { bow: 50 } };
    const { templates, stop } = await raceWithTwo(archipelagoRace('own-copy', [{ name: 'pre_rolled', value: preRolled }]));
    const written = templates.flatMap(setPlayers).map(({ source }): unknown => (source?.kind === 'yaml' ? JSON.parse(source.yaml) : null));
    const file = { name: 'Racer', game: 'Relic of the Past', 'Relic of the Past': { pre_rolled: preRolled } };
    expect(written).toEqual([file, file]);
    await stop();
  });

  test('a setup option the world does not declare is refused at lobby.open', async () => {
    const { kit } = await startRig();
    const host = connect(kit);
    host.send(archipelagoRace('own-copy', [{ name: 'speed', value: 'fast' }]));
    expect((await host.next('error')).code).toBe('setup-refused');
    host.close();
    await kit.stop();
  });
});
