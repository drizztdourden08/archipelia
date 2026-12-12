/* @layer core @kind logic */
import { PLACE_SEPARATOR } from './tracker.constants';

const placeOf = (location: string, area: string | null): string => {
  if (!area || !location.startsWith(area)) return location;
  return location.slice(area.length).replace(PLACE_SEPARATOR, '') || location;
};

export { placeOf };
