/* @layer renderer-app @kind types */
import type { AdminLobby, RunOverride } from '@archipelia/model';

type StageChipsProps = {
  lobby?: AdminLobby;
  direct: boolean;
  changes: readonly RunOverride[];
  problems: number;
};

export type { StageChipsProps };
