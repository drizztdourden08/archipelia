/* @layer testing @kind logic */
import type { IdentityProof } from '../../messages/proof.type';
import type { RaceLink, RaceLobby, RaceMember } from './race.type';
import { identityTextOf } from '../../proof/identity-text-of';
import { broadcastState } from './broadcast-state';
import { sendFailure } from './send-failure';
import { verifySignature } from './verify-signature';

const handleIdentity = (link: RaceLink, lobby: RaceLobby, member: RaceMember, proof: IdentityProof): void => {
  const { publicKey, nonce } = member;
  if (publicKey === undefined || nonce === undefined || member.identity !== 'pending') {
    sendFailure(link, { code: 'bad-message', field: 'type', message: 'No identity proof is asked of this member.' }, proof.seq);
    return;
  }
  const verified = verifySignature(publicKey, identityTextOf(nonce, member.id), proof.signature);
  member.identity = verified ? 'verified' : 'failed';
  if (!verified) {
    sendFailure(link, { code: 'auth-failed', message: 'The identity proof does not match the key in hello.' }, proof.seq);
    return;
  }
  broadcastState(lobby);
};

export { handleIdentity };
