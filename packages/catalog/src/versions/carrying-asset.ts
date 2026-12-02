/* @layer core @kind logic */
import type { ReleaseSummary } from './versions.type';

const carryingAsset = (releases: ReleaseSummary[], asset: string | undefined): ReleaseSummary[] =>
  (asset === undefined ? releases : releases.filter(({ assets }) => assets.some(({ name }) => name === asset)));

export { carryingAsset };
