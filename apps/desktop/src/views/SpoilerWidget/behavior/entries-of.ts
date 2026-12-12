/* @layer renderer-app @kind logic */
import { locationAreasOf } from '@archipelia/sessions/areas';
import type { SpoilerItemTypes, SpoilerLog } from '@archipelia/sessions/spoiler';
import type { SpoilerEntry } from '../SpoilerWidget.type';
import { entryOf } from './entry-of';

const entriesOf = (log: SpoilerLog, types: SpoilerItemTypes | null): SpoilerEntry[] => {
  const games = new Map(log.players.map((player) => [player.name, player.game]));
  const areas = locationAreasOf(log.placements.map(({ location }) => location));
  return log.placements.map((placement) => entryOf(placement, types, games, areas.get(placement.location) ?? null));
};

export { entriesOf };
