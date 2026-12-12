/* @layer core @kind logic */
import { areaNameOf } from './area-name-of';
import { PLACE_SEPARATOR, SHORT_CODE } from './area-name.constants';

const afterArea = (location: string, area: string | null): string | null => {
  if (!area || !location.startsWith(area)) return null;
  return location.slice(area.length).replace(PLACE_SEPARATOR, '') || null;
};

const afterCode = (location: string, area: string | null): string | null => {
  const [code = '', ...rest] = location.split(' ');
  return SHORT_CODE.test(code) && areaNameOf(code) === area ? rest.join(' ') || null : null;
};

const placeOf = (location: string, area: string | null): string => afterArea(location, area) ?? afterCode(location, area) ?? location;

export { placeOf };
