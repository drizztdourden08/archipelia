/* @layer core @kind logic */
import type { FirstPartyBuild } from '@archipelia/model';
import { newestVersionWithin } from './newest-version-within';

const pickBuild = (builds: FirstPartyBuild[], apVersion: string): FirstPartyBuild | undefined => {
  const version = newestVersionWithin(builds.map((build) => build.archipelagoVersion), apVersion);
  return builds.find((build) => build.archipelagoVersion === version);
};

export { pickBuild };
