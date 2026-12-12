/* @layer renderer-app @kind logic */
import { areaOf } from './area-of';
import { prefixAreasOf } from './prefix-areas-of';

const locationAreasOf = (locations: readonly string[]): Map<string, string | null> => {
  const split = new Map(locations.map((location) => [location, areaOf(location)]));
  const prefixed = prefixAreasOf([...split].filter(([, area]) => area === null).map(([location]) => location));
  return new Map([...split].map(([location, area]) => [location, area ?? prefixed.get(location) ?? null]));
};

export { locationAreasOf };
