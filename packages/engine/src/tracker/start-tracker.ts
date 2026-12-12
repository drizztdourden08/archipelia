/* @layer core @kind logic */
import type { EngineRuntime } from '@archipelia/model';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnPython } from '../process/spawn-python';
import { apRoot } from '../runtime/ap-root';
import { createReachQueue } from './create-reach-queue';
import { trackerArgs } from './tracker-args';
import { trackerMessageOf } from './tracker-message-of';
import { TRACKER_SCRIPT, TRACKER_SCRIPT_NAME } from './tracker-script.constants';
import type { TrackerProcess, TrackerStart } from './tracker.type';

const startTracker = async (runtime: EngineRuntime, start: TrackerStart): Promise<TrackerProcess> => {
  const dir = await mkdtemp(join(tmpdir(), 'archipelia-tracker-'));
  const script = join(dir, TRACKER_SCRIPT_NAME);
  await writeFile(script, TRACKER_SCRIPT, 'utf8');
  const queue = createReachQueue();
  let closed = false;
  let markEnded: () => void = () => undefined;
  const ended = new Promise<void>((resolve) => { markEnded = resolve; });
  const onLine = (line: string) => {
    const message = trackerMessageOf(line);
    if (!message) start.onLine?.(line);
    else if (message.type === 'table') start.onTable(message.table);
    else queue.answer(message);
  };
  const child = spawnPython(runtime, { args: trackerArgs(script, start), cwd: apRoot(runtime), onLine, keepStdin: true });
  const finish = (code: number) => {
    if (closed) return;
    closed = true;
    queue.failAll(new Error(`${TRACKER_SCRIPT_NAME} exited ${code}`));
    void rm(dir, { recursive: true, force: true });
    start.onExit?.(code);
    markEnded();
  };
  child.on('error', () => finish(-1));
  child.on('close', (code) => finish(code ?? -1));
  child.stdin?.on('error', () => undefined);
  const write = (text: string) => { child.stdin?.write(text); };
  return {
    reach: (checked) => (closed ? Promise.reject(new Error('The tracker has stopped.')) : queue.ask(checked, write)),
    stop: () => {
      child.kill();
      return ended;
    },
  };
};

export { startTracker };
