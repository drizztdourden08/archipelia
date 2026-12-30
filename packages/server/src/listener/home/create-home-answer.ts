/* @layer core @kind logic */
import { createHash, randomBytes, X509Certificate } from 'node:crypto';
import type { Lobby } from '@archipelia/model';
import { createProofQueue } from './create-proof-queue';
import { HOME_DIGEST, HOME_MAX_PROOFS, HOME_SALT_BYTES, HOME_VERSION } from './home.constants';
import { homeProof } from './home-proof';
import type { HomeAnswerInput } from './home.type';

const createHomeAnswer = ({ cert, lobbies, watch, rounds, onProof }: HomeAnswerInput) => {
  const salt = randomBytes(HOME_SALT_BYTES);
  const fingerprint = createHash(HOME_DIGEST).update(new X509Certificate(cert).raw).digest('hex');
  const proofs = createProofQueue({ compute: (code) => homeProof(code, salt, fingerprint, rounds), ...(onProof ? { onProof } : {}) });
  const follow = ({ code, phase }: Lobby) => (phase === 'closed' ? proofs.drop(code) : proofs.add(code));
  let unwatch: (() => void) | undefined;

  const start = (): void => {
    unwatch = watch(follow);
    void lobbies().then((known) => known.forEach(follow), () => undefined);
  };
  const stop = (): void => {
    unwatch?.();
    proofs.close();
  };
  const answer = async (): Promise<string> => {
    const open = (await lobbies()).filter(({ phase }) => phase !== 'closed');
    const found = open.flatMap(({ code }) => proofs.get(code) ?? []).slice(0, HOME_MAX_PROOFS);
    return JSON.stringify({ v: HOME_VERSION, salt: salt.toString('hex'), proofs: [...found].sort((first, second) => first.localeCompare(second)) });
  };

  return { answer, start, stop };
};

export { createHomeAnswer };
