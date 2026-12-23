/* @layer electron-main @kind logic */
import { PUBLISH_BATCH_MS } from './live-room.constants';

const createSnapshotBatch = (send: () => void) => {
  let timer: ReturnType<typeof setTimeout> | null = null;
  const cancel = () => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
  };
  const schedule = () => {
    timer ??= setTimeout(() => {
      timer = null;
      send();
    }, PUBLISH_BATCH_MS);
  };
  return { cancel, schedule };
};

export { createSnapshotBatch };
