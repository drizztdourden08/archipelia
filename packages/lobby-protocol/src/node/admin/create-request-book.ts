/* @layer protocol @kind logic */
import type { AdminMessage } from '../../admin/admin.type';
import { CALL_TIMEOUT_MS, CLOSED_TEXT, TIMEOUT_TEXT } from './admin.constants';
import type { AdminLink, RequestBook, Waiter } from './admin.type';

const createRequestBook = (link: AdminLink, defaultTimeoutMs = CALL_TIMEOUT_MS): RequestBook => {
  const waiting = new Map<number, Waiter>();
  let next = 0;
  let open = true;

  const failAll = (error: Error) => {
    open = false;
    for (const waiter of waiting.values()) {
      clearTimeout(waiter.timer);
      waiter.reject(error);
    }
    waiting.clear();
  };

  const settle = (message: AdminMessage) => {
    const id = typeof message.re === 'number' ? message.re : -1;
    const waiter = waiting.get(id);
    if (!waiter) return;
    clearTimeout(waiter.timer);
    waiting.delete(id);
    waiter.resolve(message);
  };

  const request = (body: Record<string, unknown>, timeoutMs = defaultTimeoutMs): Promise<AdminMessage> =>
    new Promise((resolve, reject) => {
      if (!open) {
        reject(new Error(CLOSED_TEXT));
        return;
      }
      next += 1;
      const id = next;
      const timer = setTimeout(() => {
        waiting.delete(id);
        reject(new Error(TIMEOUT_TEXT));
      }, timeoutMs);
      waiting.set(id, { resolve, reject, timer });
      link.send(JSON.stringify({ ...body, seq: id }));
    });

  return { request, settle, failAll, alive: () => open };
};

export { createRequestBook };
