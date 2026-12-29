/* @layer core @kind logic */
import type { Lobby, LobbyMember } from '@archipelia/model';
import type { Admitted } from '../join/admit-slots.type';
import type { JoinHello } from '../join/join-lobby.type';
import { seatPlayer } from '../join/seat-player';

const seatRacer = (draft: Lobby, member: LobbyMember, hello: JoinHello): Admitted => {
  member.racer = { state: draft.phase === 'open' ? 'waiting' : 'running' };
  return seatPlayer(draft, member, hello);
};

export { seatRacer };
