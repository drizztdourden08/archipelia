/* @layer tests @kind helper */
import { connect as connectPlain } from 'node:net';
import { connect as connectTls } from 'node:tls';

const ask = (port: number, lines: string[], secure = true): Promise<string> =>
  new Promise((resolve, reject) => {
    const socket = secure ? connectTls({ host: '127.0.0.1', port, rejectUnauthorized: false }) : connectPlain(port, '127.0.0.1');
    const received: Buffer[] = [];
    socket.on('data', (chunk: Buffer) => received.push(chunk));
    socket.once('error', reject);
    socket.once('close', () => resolve(Buffer.concat(received).toString('utf8')));
    socket.write(`${[...lines, 'Host: x'].join('\r\n')}\r\n\r\n`);
  });

export { ask };
