/* @layer renderer-app @kind logic */
import type { Check } from '@archipelia/design';
import { NO_REGION, NO_SPHERE, placeOf } from '@archipelia/sessions/tracker';
import type { TrackerRow } from '@archipelia/sessions/tracker';
import { STATE_TEXT } from './tracker-board.constants';
import { itemArtUrlOf } from './tracker-art-url';

const trackerCheckOf = (row: TrackerRow): Check => ({
  id: row.key,
  item: row.item,
  itemClass: row.itemType,
  place: placeOf(row.location, row.region),
  fullPlace: row.location,
  area: row.region ?? NO_REGION,
  sphere: row.sphere === null ? NO_SPHERE : String(row.sphere),
  finder: row.finder,
  receiver: row.own ? undefined : row.receiver,
  state: row.state,
  art: itemArtUrlOf(row.item),
  stateText: STATE_TEXT[row.state](row.finder),
});

export { trackerCheckOf };
