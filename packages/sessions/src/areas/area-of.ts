/* @layer core @kind logic */
import { AREA_SPLIT } from './areas.constants';

const areaOf = (location: string): string | null => AREA_SPLIT.exec(location)?.[1] ?? null;

export { areaOf };
