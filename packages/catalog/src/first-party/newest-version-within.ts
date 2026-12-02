/* @layer core @kind logic */
import { compareVersions } from '@archipelia/engine';

const newestVersionWithin = (versions: string[], apVersion: string): string | undefined =>
  versions
    .filter((version) => compareVersions(version, apVersion) <= 0)
    .sort((left, right) => compareVersions(right, left))[0];

export { newestVersionWithin };
