/* @layer protocol @kind logic */
import type { SocketTransport } from '../transport/transport.type';
import type { KeepAliveTiming } from './join.type';

const keepAlive = (transport: Pick<SocketTransport, 'ping' | 'heardAt'>, timing: KeepAliveTiming, onIdle: () => void, now: () => number = Date.now) => {
  const timer = setInterval(() => {
    if (now() - transport.heardAt() > timing.idleMs) onIdle();
    else transport.ping();
  }, timing.pingMs);
  timer.unref();
  return () => clearInterval(timer);
};

export { keepAlive };
