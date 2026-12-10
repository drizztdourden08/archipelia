/* @layer renderer-app @kind component */
import { jobStepper, useT, useText } from '@drizztdourden08/brock-react';
import { Stepper } from '@drizztdourden08/tessera/primitives';
import type { RunProgressProps } from './RunProgress.type';

const RunProgress = ({ job }: RunProgressProps) => {
  const t = useT();
  const text = useText();
  if (job?.state !== 'running' && job?.state !== 'failed') return null;
  return <Stepper {...jobStepper(job, t('brock-app:jobs.step.skipped'), text)} />;
};

export { RunProgress };
