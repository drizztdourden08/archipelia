/* @layer core @kind logic */
import { createHash, randomBytes, X509Certificate } from 'node:crypto';
import { HOME_DIGEST, HOME_MAX_PROOFS, HOME_SALT_BYTES, HOME_VERSION } from './home.constants';
import { homeProof } from './home-proof';
import type { HomeAnswerInput } from './home.type';

const createHomeAnswer = ({ cert, lobbies, rounds }: HomeAnswerInput) => {
  const salt = randomBytes(HOME_SALT_BYTES);
  const fingerprint = createHash(HOME_DIGEST).update(new X509Certificate(cert).raw).digest('hex');
  const proofs = new Map<string, Promise<string>>();

  const proofOf = (code: string): Promise<string> => {
    const known = proofs.get(code);
    if (known) return known;
    const made = homeProof(code, salt, fingerprint, rounds);
    proofs.set(code, made);
    made.catch(() => proofs.delete(code));
    return made;
  };

  return async (): Promise<string> => {
    const codes = (await lobbies()).filter(({ phase }) => phase !== 'closed').slice(0, HOME_MAX_PROOFS).map(({ code }) => code);
    for (const code of proofs.keys()) if (!codes.includes(code)) proofs.delete(code);
    const found = await Promise.all(codes.map(proofOf));
    return JSON.stringify({ v: HOME_VERSION, salt: salt.toString('hex'), proofs: found.toSorted((first, second) => first.localeCompare(second)) });
  };
};

export { createHomeAnswer };
