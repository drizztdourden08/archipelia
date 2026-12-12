/* @layer renderer-app @kind logic */
import type { TrackerLogic } from '@archipelia/model';
import { LOGIC_NOTE, OFFLINE_NOTE } from './tracker-board.constants';

const trackerNoteOf = (logic: TrackerLogic, live: boolean, detail: string | null): string | undefined => {
  if (!live) return OFFLINE_NOTE;
  const note = LOGIC_NOTE[logic];
  return note && logic === 'mismatch' && detail ? `${note} ${detail}.` : note;
};

export { trackerNoteOf };
