/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { raceAdmits } from '../race/race-admits';
import { usedSlots } from '../state/used-slots';
import { checkGames } from './check-games';
import { LOBBY_CLOSED, LOBBY_FULL, LOBBY_LOCKED } from './join.constants';
import type { JoinHello } from './join-lobby.type';

const checkAccess = (lobby: Lobby, hello: JoinHello): Failure | null => {
  if (lobby.phase === 'closed') return LOBBY_CLOSED;
  if (hello.resume) return null;
  if (lobby.phase !== 'open' && !raceAdmits(lobby, hello.host)) return LOBBY_LOCKED;
  if (usedSlots(lobby) + hello.slots.length > lobby.options.maxSlots) return LOBBY_FULL;
  return checkGames(lobby.options.allowedGames, hello.slots);
};

export { checkAccess };
