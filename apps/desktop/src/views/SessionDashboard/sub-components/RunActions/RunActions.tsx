/* @layer renderer-app @kind component */
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import { RUN_STAGE_TEXT } from '../../behavior/run-stage.constants';
import type { RunActionsProps } from './RunActions.type';

const RunActions = ({ stoppable, onStop }: RunActionsProps) => (
  <Button variant="danger" icon={<Icon name="square" />} disabled={!stoppable} onClick={onStop}>{RUN_STAGE_TEXT.stop}</Button>
);

export { RunActions };
