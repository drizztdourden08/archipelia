/* @layer renderer-app @kind logic */
import type { JobSnapshot } from '@drizztdourden08/brock-core';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { STARTING_STEP } from '../EngineSettings.constants';

const setupProgress = (job: JobSnapshot | null, text: (value: Text) => string): { percent: number; step: string } | null => {
  if (job?.state !== 'running') return null;
  const step = job.steps.find((entry) => entry.id === job.currentStep)?.label;
  return { percent: Math.round(job.progress * 100), step: step === undefined ? STARTING_STEP : text(step) };
};

export { setupProgress };
