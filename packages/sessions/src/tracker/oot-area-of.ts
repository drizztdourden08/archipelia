/* @layer core @kind logic */
import { AREA_NAMES } from './area-name.constants';

const ootAreaOf = (location: string, area: string | null): string | null => {
  const [first = '', second = ''] = location.split(' ');
  return AREA_NAMES.get(`${first} ${second}`) ?? AREA_NAMES.get(first) ?? area;
};

export { ootAreaOf };
