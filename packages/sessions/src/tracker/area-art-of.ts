/* @layer core @kind logic */
import { AREA_ART, DEFAULT_AREA_ART } from './area-art.constants';

const areaArtOf = (area: string): string => {
  const name = area.toLowerCase();
  return AREA_ART.find(([pattern]) => pattern.test(name))?.[1] ?? DEFAULT_AREA_ART;
};

export { areaArtOf };
