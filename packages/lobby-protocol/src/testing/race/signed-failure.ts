/* @layer testing @kind logic */
import type { Failure } from '../../protocol/protocol.type';
import type { HostTool, RaceMember } from './race.type';
import type { RaceReport } from '../../messages/race.type';
import { signedTextOf } from '../../proof/signed-text-of';
import { verifySignature } from './verify-signature';

const refused = (message: string): Failure => ({ code: 'auth-failed', message });

const signedFailure = (member: RaceMember, message: RaceReport | HostTool): Failure | null => {
  if (member.identity === 'none') return null;
  const { publicKey, nonce } = member;
  if (member.identity !== 'verified' || publicKey === undefined || nonce === undefined) {
    return refused('This member must prove its identity before a race message.');
  }
  if (message.counter === undefined || message.sig === undefined || message.counter <= member.counter) {
    return refused('A race message needs a counter above the last one and a signature.');
  }
  if (!verifySignature(publicKey, signedTextOf(message, nonce), message.sig)) return refused('The race message signature does not match.');
  member.counter = message.counter;
  return null;
};

export { signedFailure };
