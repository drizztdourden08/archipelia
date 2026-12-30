/* @layer core @kind logic */
import { createHmac, pbkdf2 } from 'node:crypto';
import { promisify } from 'node:util';
import { CODE_DASHES, HOME_DIGEST, HOME_LABEL, HOME_PROOF_BYTES, HOME_PROOF_ROUNDS } from './home.constants';

const derive = promisify(pbkdf2);

const homeProof = async (code: string, salt: Buffer, fingerprint: string, rounds: number = HOME_PROOF_ROUNDS): Promise<string> => {
  const password = Buffer.from(code.replace(CODE_DASHES, '').toUpperCase(), 'ascii');
  const key = await derive(password, salt, rounds, HOME_PROOF_BYTES, HOME_DIGEST);
  return createHmac(HOME_DIGEST, key).update(`${HOME_LABEL}\n${fingerprint}`).digest('hex');
};

export { homeProof };
