/* @layer renderer-app @kind logic */
import type { CheckPlayer } from '@archipelia/design';
import { slotProgress } from '@archipelia/sessions/tracker';
import type { TrackerRow } from '@archipelia/sessions/tracker';
import type { TrackerTable } from '@archipelia/model';

const trackerPlayersOf = (table: TrackerTable, rows: readonly TrackerRow[], reach: boolean): CheckPlayer[] =>
  slotProgress(table, rows, reach).map(({ slot, name, available }) => ({ key: String(slot), name, available: available ?? undefined }));

export { trackerPlayersOf };
