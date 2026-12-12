/* @layer core @kind logic */
import { SHORT_CODE } from './area-name.constants';

const SEPARATOR = /^[\s:-]+/;

const afterArea = (location: string, area: string | null): string | null => {
  if (!area || !location.startsWith(area)) return null;
  return location.slice(area.length).replace(SEPARATOR, '') || null;
};

const afterCode = (location: string): string | null => {
  const [code = '', ...rest] = location.split(' ');
  return SHORT_CODE.test(code) ? rest.join(' ') || null : null;
};

const placeOf = (location: string, area: string | null): string => afterArea(location, area) ?? afterCode(location) ?? location;

export { placeOf };
