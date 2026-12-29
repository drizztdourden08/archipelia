/* @layer core @kind logic */
import type { Failure, IdentityProof } from '@drizztdourden08/archipelia-lobby-protocol';
import { identityTextOf } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { isSeekRoom } from '../seek/is-seek-room';
import { memberCommit } from '../state/member-commit';
import { isRaceRoom } from './is-race-room';
import { NO_PROOF_ASKED, NOT_A_RACE, WRONG_PROOF } from './race.constants';
import { verifySignature } from './verify-signature';

const provesIdentity = (draft: Lobby): Failure | null => (isRaceRoom(draft) || isSeekRoom(draft) ? null : NOT_A_RACE);

const handleIdentity = async (ctx: LobbyContext, ref: MemberRef, proof: IdentityProof): Promise<Failure | null> => {
  const { lobby, failure } = await memberCommit(ctx, ref, provesIdentity, (_draft, member) => {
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
