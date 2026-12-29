/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { Hello, PlayHello } from '../src';
import { checkHello, checkPlayHello, decodeMessage, lobbyKindFailure, needsPlayProtocolFailure, validateMessage } from '../src';
import { loadScenario } from '../src/testing';
import { resolvePlaceholders } from '../src/testing/scenario/resolve-placeholders';
import { sampleOf } from '../src/testing/scenario/sample-of';

const versionOneHello = (): Record<string, unknown> => {
  const line = loadScenario('open-join').lines.find((candidate) => candidate.dir === 'c2s');
  if (line?.dir !== 'c2s' || !('msg' in line)) throw new Error('no hello');
  return resolvePlaceholders(line.msg, sampleOf) as Record<string, unknown>;
};

const raceHello = (change: Partial<PlayHello> = {}): PlayHello => ({
  type: 'hello',
  seq: 1,
  protocol: { name: 'archipelia-lobby', versions: [1, 2] },
  lobby: { code: 'RACE-0001' },
  client: { id: 'relic-of-the-past', name: 'Relic of the Past', version: '0.22.0', platform: { os: 'windows', arch: 'x64' } },
  player: { displayName: 'Link' },
  game: { id: 'relic-of-the-past', version: '0.22.0' },
  buildCode: 'c44b2c1',
  capabilities: ['race.v1'],
  ...change,
});

const raceLobby = { play: 'race', room: 'self', game: { id: 'relic-of-the-past', version: '0.22.0' } } as const;

describe('protocol 2 beside protocol 1', { tags: ['critical'] }, () => {
  test('a version 1 hello still validates and decodes as version 1', () => {
    const hello = versionOneHello();
    expect(validateMessage('c2s', hello)).toEqual([]);
    expect(decodeMessage(JSON.stringify(hello), { direction: 'c2s', maxBytes: 65536 }).ok).toBe(true);
  });

  test('a version 1 hello without the archipelago field is still refused', () => {
    const hello = versionOneHello();
    Reflect.deleteProperty(hello, 'archipelago');
    expect(validateMessage('c2s', hello)[0]?.path).toBe('archipelago');
  });

  test('the version 1 check still asks for the slots.yaml capability', () => {
    const hello = { ...(versionOneHello() as Hello), capabilities: [] };
    expect(checkHello(hello)?.field).toBe('capabilities');
  });

  test('a version 2 hello for a self room needs no archipelago, worlds or slots', () => {
    expect(validateMessage('c2s', raceHello())).toEqual([]);
    expect(checkPlayHello(raceHello(), raceLobby)).toBeNull();
  });

  test('a version 2 hello needs a build code of at most 64 characters', () => {
    const hello: Record<string, unknown> = { ...raceHello() };
    Reflect.deleteProperty(hello, 'buildCode');
    expect(validateMessage('c2s', hello)[0]?.path).toBe('buildCode');
    expect(validateMessage('c2s', raceHello({ buildCode: 'x'.repeat(65) }))[0]?.path).toBe('buildCode');
  });

  test('a race lobby needs the race capability and the same game', () => {
    expect(checkPlayHello(raceHello({ capabilities: [] }), raceLobby)?.field).toBe('capabilities');
    expect(checkPlayHello(raceHello({ game: undefined }), raceLobby)?.field).toBe('game');
    expect(checkPlayHello(raceHello({ game: { id: 'relic-of-the-past', version: '0.21.0' } }), raceLobby)?.code).toBe('game-mismatch');
  });

  test('an archipelago room still needs the archipelago fields', () => {
    const lobby = { play: 'together', room: 'archipelago' } as const;
    expect(checkPlayHello(raceHello({ capabilities: ['slots.yaml'] }), lobby)?.field).toBe('archipelago');
  });

  test('together with self is refused and a race lobby tells a version 1 client it needs protocol 2', () => {
    expect(lobbyKindFailure({ play: 'together', room: 'self' })?.field).toBe('lobby.room');
    expect(lobbyKindFailure({ play: 'race', room: 'self' })).toBeNull();
    expect(needsPlayProtocolFailure({ play: 'race', room: 'self' })).toMatchObject({ code: 'protocol-unsupported', supported: [2] });
  });
});
