/* @layer server @kind logic */
import { NO_SERVER, START_HINT, UNREACHABLE_CODES } from './target.constants';
import type { AdminTarget } from './target.type';

type Raw = Error & { code?: string; sha256?: string };

const noServer = (target: AdminTarget): Error => {
  const advice = target.local ? START_HINT : 'Check the address and that the server is running.';
  return Object.assign(new Error(`No server answers at ${target.label}. ${advice}`), { code: NO_SERVER });
};

const connectionProblem = (error: unknown, target: AdminTarget): Error => {
  const raw = (error instanceof Error ? error : new Error(String(error))) as Raw;
  if (raw.sha256) {
    return new Error(`The server certificate is not the pinned one. It presented SHA-256 ${raw.sha256}. If it was renewed on purpose, save the remote again with the new pin.`);
  }
  if (raw.message.includes('token is wrong')) return new Error(`The admin token was refused by ${target.label}. Check the token file is the one of that server.`);
  if ((raw.code !== undefined && UNREACHABLE_CODES.includes(raw.code)) || raw.message.includes('did not answer in time')) return noServer(target);
  return raw;
};

export { connectionProblem };
