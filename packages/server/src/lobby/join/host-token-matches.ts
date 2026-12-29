/* @layer core @kind logic */
import { timingSafeEqual } from 'node:crypto';
import { hashToken } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { Lobby } from '@archipelia/model';

const hostTokenMatches = ({ hostTokenHash }: Lobby, token: string | undefined): boolean => {
  if (token === undefined || hostTokenHash === undefined) return false;
  const given = Buffer.from(hashToken(token));
  const held = Buffer.from(hostTokenHash);
  return given.length === held.length && timingSafeEqual(given, held);
};

export { hostTokenMatches };
