/* @layer core @kind logic */
import { AREA_NAMES } from './area-name.constants';

const areaNameOf = (area: string): string => AREA_NAMES.get(area) ?? area;

export { areaNameOf };
