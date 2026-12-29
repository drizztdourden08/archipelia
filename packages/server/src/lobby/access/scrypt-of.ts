/* @layer core @kind logic */
import { scrypt } from 'node:crypto';
import { HASH_BYTES } from './access.constants';

const scryptOf = (password: string, salt: string): Promise<Buffer> =>
  new Promise((resolve, reject) => {
    scrypt(password, salt, HASH_BYTES, (error, key) => (error ? reject(error) : resolve(key)));
  });

export { scryptOf };
