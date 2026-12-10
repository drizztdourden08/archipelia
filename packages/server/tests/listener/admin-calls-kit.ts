/* @layer tests @kind helper */
import { afterEach } from 'vitest';
import type { InstalledGame, OptionDef } from '@archipelia/model';
import type { AdminTools } from '../../src/listener/listener.type';
import { noTools } from '../../src/listener/admin/no-tools';
import { startLobbyRig } from '../../src/testing';

const option = (patch: Partial<OptionDef> & Pick<OptionDef, 'key' | 'kind' | 'default'>): OptionDef => ({
  displayName: patch.key, group: 'Game', description: '', visibility: ['simple'], weightable: true, ...patch,
});

const ZELDA: InstalledGame = {
  apworld: 'zelda', game: 'Zelda', version: '1.0.0', source: 'index', installedAt: 1, sha256: 'a'.repeat(64), verified: true,
  layout: 'apworld', path: 'zelda.apworld', requires: [],
  schema: {
    game: 'Zelda', worldVersion: '1.0.0', groups: ['Game'], presets: {},
    options: [
      option({ key: 'goal', kind: 'choice', default: 'ganon', choices: [{ value: 'ganon', label: 'Ganon' }, { value: 'pedestal', label: 'Pedestal' }] }),
      option({ key: 'death_link', kind: 'toggle', default: false }),
      option({ key: 'count', kind: 'range', default: 5, range: { min: 1, max: 10 } }),
    ],
  },
};

const toolsOf = (patch: Partial<AdminTools>): AdminTools => ({ ...noTools(), ...patch });

const stops: (() => Promise<void>)[] = [];

afterEach(async () => {
  await Promise.all(stops.splice(0).map((stop) => stop()));
});

const trackStop = (stop: () => Promise<void>) => {
  stops.push(stop);
};

const startTracked = async (patch: Partial<AdminTools> = {}) => {
  const rig = await startLobbyRig(toolsOf(patch));
  trackStop(rig.stop);
  return rig;
};

export { startTracked, toolsOf, trackStop, ZELDA };
