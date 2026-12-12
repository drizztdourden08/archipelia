/* @layer renderer-app @kind logic */
import type { LobbyStageMeta } from '@archipelia/design';
import { countLabel } from '../../../stage';
import { RUN_STAGE_TEXT } from './run-stage.constants';

const runMeta = (count: number, uptime: string | null): LobbyStageMeta[] => [
  { icon: 'users', text: countLabel(count) },
  ...(uptime ? [{ icon: 'clock' as const, text: `${RUN_STAGE_TEXT.up} ${uptime}` }] : []),
];

export { runMeta };
