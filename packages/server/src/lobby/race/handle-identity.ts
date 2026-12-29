/* @layer core @kind logic */
import type { Failure, IdentityProof } from '@drizztdourden08/archipelia-lobby-protocol';
import { identityTextOf } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { NO_PROOF_ASKED, WRONG_PROOF } from './race.constants';
import { raceCommit } from './race-commit';
import { verifySignature } from './verify-signature';

const handleIdentity = async (ctx: LobbyContext, ref: MemberRef, proof: IdentityProof): Promise<Failure | null> => {
  const { lobby, failure } = await raceCommit(ctx, ref, (_draft, member) => {
    const { identity } = member;
    if (identity?.state !== 'pending') return NO_PROOF_ASKED;
    const verified = verifySignature(identity.publicKey, identityTextOf(identity.nonce, member.id), proof.signature);
    identity.state = verified ? 'verified' : 'failed';
    return verified ? null : WRONG_PROOF;
  });
  if (lobby) ctx.publish(lobby);
  return failure;
};

export { handleIdentity };
