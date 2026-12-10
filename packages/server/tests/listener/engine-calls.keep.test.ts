/* @layer tests @kind test */
import { afterEach, describe, expect, test } from 'vitest';
import { ENGINE_JOB } from '@archipelia/model';
import type { EngineChoice, EngineOverview } from '@archipelia/model';
import type { JobUpdate } from '../../src/listener/listener.type';
import { startLobbyRig } from '../../src/testing';
import { toolsOf } from './admin-calls-kit';

const OVERVIEW: EngineOverview = { installed: [] } as never;

const stops: (() => Promise<void>)[] = [];

afterEach(async () => {
  await Promise.all(stops.splice(0).map((stop) => stop()));
});

const start = async (outcome: string) => {
  const listeners = new Set<(update: JobUpdate) => void>();
  const chosen: EngineChoice[] = [];
  const tell = (update: JobUpdate) => listeners.forEach((listener) => listener(update));
  const rig = await startLobbyRig(toolsOf({
    engine: {
      overview: () => Promise.resolve(OVERVIEW),
      install: (choice) => {
        chosen.push(choice);
        tell({ jobId: ENGINE_JOB, stage: 'python', message: 'Download Python', progress: 0.5 });
        tell({ jobId: 'other-job', stage: 'x', message: 'not mine' });
        return Promise.resolve({ outcome, error: 'no space' });
      },
      switchTo: () => Promise.resolve(OVERVIEW),
      remove: () => Promise.resolve(OVERVIEW),
    },
    watchJobs: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  }));
  stops.push(rig.stop);
  return { rig, chosen, listeners };
};

describe('I-210 engine calls install, switch and remove an engine', { tags: ['critical'] }, () => {
  test('engine.install pushes the engine job updates and replies with the overview', async () => {
    const { rig, chosen, listeners } = await start('installed');
    expect(await rig.call('engine.install', { ap: '0.6.8' })).toBe(OVERVIEW);
    expect(chosen[0]?.ap).toBe('0.6.8');
    expect(rig.events).toEqual([{ type: 'job.update', jobId: ENGINE_JOB, stage: 'python', message: 'Download Python', progress: 0.5 }]);
    expect(listeners.size).toBe(0);
  });

  test('engine.install fails with the engine error and engine.install needs an ap', async () => {
    const { rig } = await start('failed');
    await expect(rig.call('engine.install', { ap: '0.6.8' })).rejects.toThrow('no space');
    await expect(rig.call('engine.install', {})).rejects.toThrow('ap');
  });

  test('engine.switch and engine.remove reply with the overview and need an id', async () => {
    const { rig } = await start('installed');
    expect(await rig.call('engine.switch', { id: 'e1' })).toBe(OVERVIEW);
    expect(await rig.call('engine.remove', { id: 'e1' })).toBe(OVERVIEW);
    await expect(rig.call('engine.switch', {})).rejects.toThrow('id');
  });
});
