/* @layer renderer-app @kind component */
import { Tag } from '@drizztdourden08/tessera/primitives';
import { RUN_STATUS, phaseLook } from '../../../../stage';
import { progressLabel } from '../../behavior/progress-label';
import { RUN_STAGE_TEXT } from '../../behavior/run-stage.constants';
import type { RunChipsProps } from './RunChips.type';

const RunChips = ({ status, job }: RunChipsProps) => {
  const look = RUN_STATUS[status];
  const label = status === 'hosting' ? RUN_STAGE_TEXT.running : look.label;
  const percent = progressLabel(job);
  return <Tag {...phaseLook(look.tone)} pill dot>{percent ? `${label} ${percent}` : label}</Tag>;
};

export { RunChips };
