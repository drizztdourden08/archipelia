/* @layer renderer-app @kind types */
import type { CheckPlayer } from '../../CheckTracker.type';

type PlayerChipsProps = { players: readonly CheckPlayer[]; active: string; onChange: (key: string) => void };

export type { PlayerChipsProps };
