/* @layer core @kind logic */
import { newToken } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { Lobby, LobbyMember } from '@archipelia/model';
import type { Admitted } from '../join/admit-slots.type';
import { LOBBY_FULL } from '../join/join.constants';
import type { JoinHello } from '../join/join-lobby.type';
import { rejected } from '../state/rejected';
import { usedSlots } from '../state/used-slots';

const seatRacer = (draft: Lobby, member: LobbyMember, { identity }: JoinHello): Admitted => {
  if (usedSlots(draft, member.id) + 1 > draft.options.maxSlots) throw rejected(LOBBY_FULL);
  member.racer = { state: draft.phase === 'open' ? 'waiting' : 'running' };
  if (identity) member.identity = { publicKey: identity.publicKey, nonce: newToken(), state: 'pending', counter: 0 };
  return { slots: [], worlds: [], notices: [] };
};

export { seatRacer };
