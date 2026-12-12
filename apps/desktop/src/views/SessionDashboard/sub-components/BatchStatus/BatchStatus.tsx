/* @layer renderer-app @kind component */
import { Button, Flex, ProgressBar } from '@drizztdourden08/tessera/primitives';
import { batchLabel } from '../../behavior/batch-label';
import type { BatchStatusProps } from './BatchStatus.type';

const BatchStatus = ({ progress, onStop, onDismiss }: BatchStatusProps) => {
  if (!progress) return null;
  const over = progress.finished;
  return (
    <Flex gap="sm" align="center">
      <ProgressBar value={progress.done} max={progress.total} label={batchLabel(progress)} showValue={false} tone={progress.failed > 0 ? 'warning' : 'primary'} />
      {over
        ? <Button size="sm" variant="secondary" onClick={onDismiss}>Dismiss</Button>
        : <Button size="sm" variant="secondary" onClick={onStop}>Stop the rest</Button>}
    </Flex>
  );
};

export { BatchStatus };
