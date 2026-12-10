/* @layer protocol @kind logic */
import { JOIN_TEXT } from './join.constants';
import type { LinkMessage, Waiter } from './join.type';

const createWaiterBook = () => {
  const waiters = new Set<Waiter>();
  let closed = false;

  const take = (message: LinkMessage) => {
    const waiter = [...waiters].find((candidate) => candidate.match(message));
    if (!waiter) return;
    waiters.delete(waiter);
    waiter.resolve(message);
  };

  const closeAll = () => {
    closed = true;
    for (const waiter of waiters) waiter.reject(new Error(JOIN_TEXT.closed));
    waiters.clear();
  };

  const failReply = (re: number, error: Error) => {
    for (const waiter of [...waiters]) {
      if (waiter.re !== re) continue;
      waiters.delete(waiter);
      waiter.reject(error);
    }
  };

  const waitFor = (match: (message: LinkMessage) => boolean, timeoutMs: number, re?: number) => new Promise<LinkMessage>((resolve, reject) => {
    if (closed) {
      reject(new Error(JOIN_TEXT.closed));
      return;
    }
    const timer = setTimeout(() => {
      waiters.delete(waiter);
      reject(new Error(JOIN_TEXT.noReply));
    }, timeoutMs);
    const waiter: Waiter = {
      match,
      ...(re === undefined ? {} : { re }),
      resolve: (message) => { clearTimeout(timer); resolve(message); },
      reject: (error) => { clearTimeout(timer); reject(error); },
    };
    waiters.add(waiter);
  });

  return { take, failReply, closeAll, waitFor };
};

export { createWaiterBook };
