/* @layer core @kind logic */
import { randomBytes } from 'node:crypto';
import { SALT_BYTES } from './access.constants';
import type { PasswordHash } from './access.type';
import { scryptOf } from './scrypt-of';

const hashPassword = async (password: string): Promise<PasswordHash> => {
  const salt = randomBytes(SALT_BYTES).toString('hex');
  return { salt, hash: (await scryptOf(password, salt)).toString('hex') };
};

export { hashPassword };
