/* @layer renderer-app @kind logic */
import { areaArtOf, itemArtOf } from '@archipelia/sessions/tracker';

const artUrlOf = (folder: 'items' | 'areas', name: string): string => `${import.meta.env.BASE_URL}tracker/${folder}/${name}.webp`;

const itemArtUrlOf = (item: string): string => artUrlOf('items', itemArtOf(item));

const areaArtUrlOf = (area: string): string => artUrlOf('areas', areaArtOf(area));

export { areaArtUrlOf, itemArtUrlOf };
