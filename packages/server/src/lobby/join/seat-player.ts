/* @layer core @kind logic */
import { newToken } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { rejected } from '../state/rejected';
import { usedSlots } from '../state/used-slots';
import type { Admitted } from './admit-slots.type';
import { claimName } from './claim-name';
import { LOBBY_FULL } from './join.constants';
import type { JoinHello } from './join-lobby.type';

const seatPlayer = (draft: Lobby, member: LobbyMember, { identity }: JoinHello): Admitted => {
  if (usedSlots(draft, member.id) + 1 > draft.options.maxSlots) throw rejected(LOBBY_FULL);
  claimName(draft, member.id, member.displayName);
  if (identity) member.identity = { publicKey: identity.publicKey, nonce: newToken(), state: 'pending', counter: 0 };
  return { slots: [], worlds: [], notices: [] };
};

export { seatPlayer };
