/* @layer core @kind logic */
import { timingSafeEqual } from 'node:crypto';
import type { PasswordHash } from './access.type';
import { scryptOf } from './scrypt-of';

const passwordMatches = async (password: string, stored: PasswordHash): Promise<boolean> => {
  const given = await scryptOf(password, stored.salt);
  const held = Buffer.from(stored.hash, 'hex');
  return held.length === given.length && timingSafeEqual(given, held);
};

export { passwordMatches };
