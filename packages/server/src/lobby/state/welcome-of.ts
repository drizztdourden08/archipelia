/* @layer core @kind logic */
import type { PlayWelcome, Welcome } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSION, PROTOCOL_NAME, PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import { SERVER_NAME } from '../lobby.constants';
import { apOf } from './ap-of';
import { engineRef } from './engine-ref';
import { kindOf } from './kind-of';
import { legacyPhaseOf } from './legacy-phase-of';
import { limitsOf } from './limits-of';
import type { WelcomeInput } from './welcome-of.type';

const welcomeOf = ({ lobby, member, token, need, re, resumed, serverVersion }: WelcomeInput): Welcome | PlayWelcome => {
  const head = { type: 'welcome' as const, server: { name: SERVER_NAME, version: serverVersion }, need, limits: limitsOf(lobby), ...(re === undefined ? {} : { re }) };
  const facts = { id: lobby.id, name: lobby.name, admission: lobby.options.admission, allowUnlisted: lobby.options.allowUnlisted, phase: lobby.phase };
  const self = { id: member.id, token, admission: member.admission, trust: member.trust, ...(resumed ? { resumed: true } : {}) };
  if (member.protocol !== PLAY_PROTOCOL_VERSION) {
    return { ...head, protocol: { name: PROTOCOL_NAME, version: PROTOCOL_VERSION }, lobby: { ...facts, phase: legacyPhaseOf(lobby.phase), engine: { ap: apOf(lobby) } }, member: self };
  }
  const identity = member.identity?.state === 'pending' ? { identity: { nonce: member.identity.nonce } } : {};
  return { ...head, ...identity, protocol: { name: PROTOCOL_NAME, version: PLAY_PROTOCOL_VERSION }, lobby: { ...facts, ...engineRef(lobby), ...kindOf(lobby) }, member: { ...self, host: member.host === true } };
};

export { welcomeOf };
