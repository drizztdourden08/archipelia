/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { parseRegistry } from '../src/registry/parse-registry';

const client = {
  id: 'demo', name: 'Demo', homepage: 'https://example.com', games: ['Demo Game'], status: 'active',
  trust: { method: 'github-attestation', repo: 'owner/repo', workflow: '.github/workflows/release.yml', refs: ['refs/heads/main'], issuer: 'https://token.actions.githubusercontent.com' },
};

const asset = { url: 'https://example.com/demo-1.0.0.zip', size: 10, sha256: 'a'.repeat(64) };

const tool = (patch: Record<string, unknown> = {}) => ({ id: 'demo', version: '1.0.0', option: 'demo_options.demo_exe', exe: 'demo.exe', assets: { win32: asset }, ...patch });

const game = (hostTools?: unknown) => ({
  game: 'Demo Game', module: 'demo_game', displayName: 'Demo Game', home: 'https://example.com', tags: ['puzzle'], client: 'demo',
  release: { repo: 'owner/repo', world: 'demo_game.apworld', manifest: 'demo_game.apworld.json', bundle: 'demo_game.apworld.sigstore.json' },
  ...(hostTools === undefined ? {} : { hostTools }),
});

const parsed = (hostTools?: unknown) => parseRegistry({ format: 1, clients: [client], games: [game(hostTools)] });

describe('K4 I-179 parseRegistry hostTools', { tags: ['critical'] }, () => {
  test('a game without hostTools parses as before', () => {
    const result = parsed();
    expect(result.ok && result.registry.games[0]).not.toHaveProperty('hostTools');
  });

  test('a game with a well formed tool keeps it', () => {
    const result = parsed([tool({ assets: { win32: asset, linux: { ...asset, url: 'https://example.com/demo.tar.gz' } } })]);
    expect(result.ok && result.registry.games[0]?.hostTools?.[0]).toMatchObject({ id: 'demo', option: 'demo_options.demo_exe', exe: 'demo.exe' });
    expect(result.ok && Object.keys(result.registry.games[0]?.hostTools?.[0]?.assets ?? {})).toEqual(['win32', 'linux']);
  });

  test.each([
    ['an exe with a path', tool({ exe: 'bin/demo.exe' })],
    ['an option that is not a dotted name', tool({ option: 'demo options' })],
    ['an http url', tool({ assets: { win32: { ...asset, url: 'http://example.com/demo.zip' } } })],
    ['an unknown archive type', tool({ assets: { win32: { ...asset, url: 'https://example.com/demo.exe' } } })],
    ['a short hash', tool({ assets: { win32: { ...asset, sha256: 'abc' } } })],
    ['a zero size', tool({ assets: { win32: { ...asset, size: 0 } } })],
    ['no assets', tool({ assets: {} })],
    ['an unknown platform', tool({ assets: { plan9: asset } })],
  ])('refuses %s and drops the game', (_name, bad) => {
    const result = parsed([bad]);
    expect(result.ok && result.registry.games).toEqual([]);
    expect(result.ok && result.problems[0]).toContain('hostTools');
  });

  test('refuses a repeated tool id and a hostTools value that is not a list', () => {
    expect(parsed([tool(), tool()]).ok && (parsed([tool(), tool()]) as { registry: { games: unknown[] } }).registry.games).toEqual([]);
    expect(parsed({ id: 'demo' }).ok && (parsed({ id: 'demo' }) as { registry: { games: unknown[] } }).registry.games).toEqual([]);
  });
});
