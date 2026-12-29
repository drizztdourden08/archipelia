/* @layer core @kind logic */
import { waitForLine } from '../gg-host/wait-for-line';
import type { LineSource, LineWait } from '../gg-host/wait-for-line.type';
import { HOSTING, LISTENING } from './local-host.constants';

const waitForRoomLines = async (source: LineSource, exited: Promise<never>, wait: Pick<LineWait, 'timeoutMs' | 'since'>) => {
  const stopper = new AbortController();
  const options = { ...wait, signal: stopper.signal };
  const announced = waitForLine(source, { ...options, pattern: HOSTING, what: 'MultiServer to start hosting' });
  const listening = waitForLine(source, { ...options, pattern: LISTENING, what: 'MultiServer to listen on its port' });
  try {
    return await Promise.race([Promise.all([announced, listening]), exited]);
  } finally {
    stopper.abort();
  }
};

export { waitForRoomLines };
