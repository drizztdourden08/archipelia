/* @layer core @kind logic */
import { newToken } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { LobbyMember } from '@archipelia/model';

const renewIdentity = (member: LobbyMember): void => {
  if (member.identity) member.identity = { ...member.identity, state: 'pending', nonce: newToken() };
};

export { renewIdentity };
