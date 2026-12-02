/* @layer electron-main @kind logic */
import { RETRY_FIRST_MS, RETRY_MAX_MS } from './lobbies.constants';

const createRetryTimer = () => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let delay = RETRY_FIRST_MS;

  const cancel = () => {
    if (timer) clearTimeout(timer);
    timer = undefined;
    delay = RETRY_FIRST_MS;
  };

  const schedule = (run: () => void): number => {
    const wait = delay;
    delay = Math.min(delay * 2, RETRY_MAX_MS);
    timer = setTimeout(() => {
      timer = undefined;
      run();
    }, wait);
    return wait;
  };

  return { cancel, schedule, pending: () => timer !== undefined };
};

export { createRetryTimer };
