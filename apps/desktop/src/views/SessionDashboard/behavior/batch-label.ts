/* @layer renderer-app @kind logic */
import type { BatchProgress } from './batch.type';

const headOf = (progress: BatchProgress, base: string): string => {
  if (progress.stopped) return `Stopped at ${base}`;
  return progress.finished ? `Done, ${base}` : base;
};

const batchLabel = (progress: BatchProgress): string => {
  const base = `${progress.done} of ${progress.total}`;
  const notes = [
    progress.failed > 0 ? `${progress.failed} failed` : '',
    progress.declined > 0 ? `${progress.declined} skipped` : '',
  ].filter(Boolean);
  const head = headOf(progress, base);
  return notes.length > 0 ? `${head}, ${notes.join(', ')}` : head;
};

export { batchLabel };
