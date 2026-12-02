/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { carryingAsset } from '../src/versions/carrying-asset';
import type { ReleaseSummary } from '../src/versions/versions.type';

const releaseOf = (tag: string, names: string[]): ReleaseSummary => ({
  tag, prerelease: false, publishedAt: '', assets: names.map((name, id) => ({ id, name })),
});

const RELEASES = [releaseOf('v1.0.0', ['ootrr.apworld.json']), releaseOf('windows-parts', ['parts.zip'])];

describe('versions carrying the declared asset', () => {
  test('keeps a release with the manifest and drops one without it', { tags: ['critical'] }, () => {
    expect(carryingAsset(RELEASES, 'ootrr.apworld.json').map(({ tag }) => tag)).toEqual(['v1.0.0']);
  });

  test('keeps every release when no asset is declared', { tags: ['critical'] }, () => {
    expect(carryingAsset(RELEASES, undefined)).toEqual(RELEASES);
  });
});
