/* @layer core @kind logic */
import type { InstalledGame } from '@archipelia/model';

const gameSummary = ({ apworld, game, version, source, verified, trust }: InstalledGame) => ({
  apworld, game, version, source, verified, trust: trust ?? null,
});

export { gameSummary };
