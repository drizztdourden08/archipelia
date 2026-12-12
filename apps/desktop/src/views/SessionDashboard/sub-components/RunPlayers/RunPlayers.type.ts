/* @layer renderer-app @kind types */
import type { Session } from '@archipelia/model';
import type { PlayerView } from '@archipelia/sessions/live-room';
import type { SlotProgress } from '@archipelia/sessions/tracker';

type RunPlayersProps = { session: Session; rows: readonly PlayerView[]; progress?: readonly SlotProgress[] };

export type { RunPlayersProps };
