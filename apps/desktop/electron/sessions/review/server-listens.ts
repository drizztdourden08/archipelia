/* @layer electron-main @kind logic */
import { connect } from 'node:net';
import { LISTEN_WAIT_MS, MS_PER_SECOND } from '../../../src/review/review.constants';
import { waitUntil } from './wait-until';

const accepts = (port: number): Promise<boolean> =>
  new Promise((resolve) => {
    const socket = connect({ host: '127.0.0.1', port });
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('error', () => resolve(false));
  });

const serverListens = async (port: number): Promise<void> => {
  const listening = await waitUntil(() => accepts(port), LISTEN_WAIT_MS);
  if (!listening) throw new Error(`nothing accepted a connection on port ${port} within ${LISTEN_WAIT_MS / MS_PER_SECOND} s`);
};

export { serverListens };
