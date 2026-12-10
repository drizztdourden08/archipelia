/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { CommandContext } from '../cli.type';
import type { JobProgress } from './progress.type';

const textOf = (message: Record<string, unknown>): string => {
  const progress = typeof message.progress === 'number' ? ` ${Math.round(message.progress * 100)}%` : '';
  return `${String(message.stage ?? '')}${progress} ${String(message.message ?? '')}`.trim();
};

const jobProgress = (client: AdminClient, context: Pick<CommandContext, 'json' | 'out' | 'raw'>): JobProgress => {
  const live = !context.json && context.raw !== undefined;
  let last = '';
  let open = false;
  const off = client.on('job.update', (message) => {
    const text = textOf(message);
    if (context.json || text === last) return;
    last = text;
    if (live) {
      context.raw?.(`\r\u001b[2K${text}`);
      open = true;
    } else context.out(text);
  });
  return {
    stop: () => {
      off();
      if (open) context.raw?.('\n');
      open = false;
    },
  };
};

export { jobProgress };
