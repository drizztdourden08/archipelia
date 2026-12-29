/* @layer core @kind logic */
import type { Failure, RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import { signedTextOf } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyMember } from '@archipelia/model';
import { BAD_SIGNATURE, UNPROVEN, UNSIGNED } from './race.constants';
import type { HostTool } from './race.type';
import { verifySignature } from './verify-signature';

const signedFailure = ({ identity }: LobbyMember, message: RaceReport | HostTool): Failure | null => {
  if (!identity) return null;
  if (identity.state !== 'verified') return UNPROVEN;
  if (message.counter === undefined || message.sig === undefined || message.counter <= identity.counter) return UNSIGNED;
  if (!verifySignature(identity.publicKey, signedTextOf(message, identity.nonce), message.sig)) return BAD_SIGNATURE;
  identity.counter = message.counter;
  return null;
};

export { signedFailure };
