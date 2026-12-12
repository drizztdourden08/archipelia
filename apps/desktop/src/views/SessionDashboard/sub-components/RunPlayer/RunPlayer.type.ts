/* @layer renderer-app @kind types */
import type { Session } from '@archipelia/model';
import type { PlayerView } from '@archipelia/sessions/live-room';
import type { ConfirmCommand } from '../../behavior/player-command-groups.type';

type RunPlayerProps = { session: Session; row: PlayerView; confirm: ConfirmCommand; off: boolean };

export type { RunPlayerProps };
