/* @layer tests @kind test */
import { describe, expect, it } from 'vitest';
import type { Session } from '@archipelia/model';
import { trackedIdOf } from '../../src/views/SessionDashboard/behavior/tracked-id-of';

const run = (over: Partial<Session>): Session => ({ id: 'run1', ...over }) as Session;

describe('trackedIdOf', { tags: ['critical'] }, () => {
  it('names no run to track until the run has its seed', () => {
    expect(trackedIdOf(null)).toBe('');
    expect(trackedIdOf(run({}))).toBe('');
    expect(trackedIdOf(run({ output: { zip: 'seed.zip', files: [], generateLog: 'generate.log' } }))).toBe('run1');
  });
});
