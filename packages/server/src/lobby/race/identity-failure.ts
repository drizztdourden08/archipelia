/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyMember } from '@archipelia/model';
import type { JoinHello } from '../join/join-lobby.type';
import { OTHER_KEY } from './race.constants';

const identityFailure = ({ identity }: LobbyMember, hello: JoinHello): Failure | null =>
  identity && hello.identity?.publicKey !== identity.publicKey ? OTHER_KEY : null;

export { identityFailure };
