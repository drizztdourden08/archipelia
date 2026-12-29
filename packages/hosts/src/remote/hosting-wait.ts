/* @layer core @kind logic */
import type { LineSource } from '../gg-host/wait-for-line.type';
import type { StreamHandle } from './remote.type';
import { waitForRoomLines } from '../local/wait-for-room-lines';

const waitForHosting = async (source: LineSource, tail: StreamHandle, timeoutMs: number, since: number) => {
  const exited = tail.done.then((code) => Promise.reject(new Error(`MultiServer exited before hosting (log stream closed with ${code})`)));
  await waitForRoomLines(source, exited, { timeoutMs, since });
};

export { waitForHosting };
