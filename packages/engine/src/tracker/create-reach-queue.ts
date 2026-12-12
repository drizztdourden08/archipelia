/* @layer core @kind logic */
import type { TrackerSlotIds } from '@archipelia/model';
import type { ReachWaiter, TrackerMessage } from './tracker.type';

const createReachQueue = () => {
  const waiting = new Map<number, ReachWaiter>();
  let next = 0;

  const ask = (checked: readonly TrackerSlotIds[], write: (text: string) => void) => new Promise<TrackerSlotIds[]>((resolve, reject) => {
    next += 1;
    waiting.set(next, { resolve, reject });
    write(`${JSON.stringify({ id: next, checked })}\n`);
  });

  const answer = (message: TrackerMessage) => {
    if (message.type === 'table' || message.id === null) return;
    const { id } = message;
    const waiter = waiting.get(id);
    if (!waiter) return;
    waiting.delete(id);
    if (message.type === 'reach') waiter.resolve(message.reach);
    else waiter.reject(new Error(message.detail));
  };

  const failAll = (error: Error) => {
    waiting.forEach((waiter) => waiter.reject(error));
    waiting.clear();
  };

  return { answer, ask, failAll };
};

export { createReachQueue };
