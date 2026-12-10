/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { JobSnapshot } from '@drizztdourden08/brock-core';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { setupProgress } from '../../src/views/EngineSettings/behavior/setup-progress';

const job = (patch: Partial<JobSnapshot>): JobSnapshot => ({
  id: 'archipelia-engine-setup', title: 'Engine', state: 'running', currentStep: 'python', progress: 0.42, stepProgress: 0.5, line: null, error: null,
  log: [], startedAt: 0, endedAt: null, cancellable: false, visible: true,
  steps: [
    { id: 'python', label: 'Download Python', weight: 1, state: 'current' },
    { id: 'source', label: 'Fetch Archipelago', weight: 1, state: 'upcoming' },
  ],
  ...patch,
});

const plain = (value: Text): string => (typeof value === 'string' ? value : '');

describe('K1 engine setup progress', { tags: ['critical'] }, () => {
  test('a running setup shows its percent and current step', () => {
    expect(setupProgress(job({}), plain)).toEqual({ percent: 42, step: 'Download Python' });
  });

  test('a setup with no current step yet is starting', () => {
    expect(setupProgress(job({ currentStep: null, progress: 0 }), plain)).toEqual({ percent: 0, step: 'Starting' });
  });

  test('no bar when no setup runs', () => {
    expect(setupProgress(null, plain)).toBeNull();
    expect(setupProgress(job({ state: 'done' }), plain)).toBeNull();
    expect(setupProgress(job({ state: 'failed' }), plain)).toBeNull();
  });
});
