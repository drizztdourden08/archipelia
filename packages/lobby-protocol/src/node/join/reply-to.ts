/* @layer protocol @kind logic */
import type { LinkMessage } from './join.type';

const replyTo = (message: LinkMessage): number | undefined => ('re' in message ? message.re : undefined);

export { replyTo };
