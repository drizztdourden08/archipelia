/* @layer core @kind logic */
import type { JobHandle, StartJob } from '@drizztdourden08/brock-core/jobs';
import { isRecord } from '@archipelia/model';
import type { JobUpdate } from '../listener/listener.type';

const textOf = (text: unknown): string => {
  if (typeof text === 'string') return text;
  return isRecord(text) && typeof text.key === 'string' ? text.key : '';
};

const tapJobs = (start: StartJob, notify: (update: JobUpdate) => void): StartJob => (id, steps, options) => {
  const handle = start(id, steps, options);
  let stage = steps[0]?.id ?? 'start';
  const send = (name: string, message: string, progress?: number) =>
    notify({ jobId: id, stage: name, message, ...(progress === undefined ? {} : { progress }) });
  send(stage, '');
  const tapped: JobHandle = {
    ...handle,
    step: (stepId, line) => {
      stage = stepId;
      send(stage, textOf(line));
      handle.step(stepId, line);
    },
    progress: (fraction, line) => {
      send(stage, textOf(line), fraction);
      handle.progress(fraction, line);
    },
    line: (text) => {
      send(stage, textOf(text));
      handle.line(text);
    },
    log: (message, level) => {
      send(stage, message);
      handle.log(message, level);
    },
    done: (line) => {
      send('done', textOf(line), 1);
      handle.done(line);
    },
    fail: (error) => {
      send('failed', error instanceof Error ? error.message : String(error));
      handle.fail(error);
    },
  };
  return tapped;
};

export { tapJobs };
