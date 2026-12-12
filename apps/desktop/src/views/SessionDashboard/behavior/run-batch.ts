/* @layer renderer-app @kind logic */
import type { BatchDeps, BatchProgress } from './batch.type';

const runBatch = async (lines: readonly string[], deps: BatchDeps): Promise<BatchProgress> => {
  const now = deps.now ?? Date.now;
  let progress: BatchProgress = { done: 0, total: lines.length, failed: 0, declined: 0, stopped: false, finished: false };
  deps.onProgress(progress);
  for (const line of lines) {
    if (deps.stopped()) {
      progress = { ...progress, stopped: true };
      break;
    }
    if (await deps.confirm(line)) {
      const since = now();
      const ok = await deps.send(line);
      if (ok) await deps.waitReply(since);
      progress = { ...progress, failed: progress.failed + (ok ? 0 : 1) };
    } else {
      progress = { ...progress, declined: progress.declined + 1 };
    }
    progress = { ...progress, done: progress.done + 1 };
    deps.onProgress(progress);
  }
  progress = { ...progress, finished: true };
  deps.onProgress(progress);
  return progress;
};

export { runBatch };
