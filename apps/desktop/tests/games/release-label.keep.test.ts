/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { CatalogEntry, InstalledGame } from '@archipelia/model';
import { toastLabel } from '../../src/views/GameStore/behavior/release-label';

const entry = { apworld: 'relic', firstParty: { bundleUrl: 'https://x/b', appVersion: '0.5.1', worldVersion: '0.1.0' } } as CatalogEntry;
const installed = (patch: Partial<InstalledGame> = {}) => ({ apworld: 'relic', version: '0.1.0', ...patch }) as InstalledGame;

describe('K2 the install toast names the installed release', { tags: ['critical'] }, () => {
  test('it uses the release tag, not the world version', () => {
    expect(toastLabel(installed({ release: { tag: 'v0.5.1', prerelease: false } }), entry)).toBe('0.5.1');
    expect(toastLabel(installed({ release: { tag: 'v0.5.1', prerelease: false } }))).toBe('0.5.1');
  });

  test('with no release label it falls back to the world version', () => {
    expect(toastLabel(installed())).toBe('0.1.0');
  });
});
