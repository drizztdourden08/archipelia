/* @layer core @kind logic */
import { lobbyJoinable } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { legacyPhaseOf } from './legacy-phase-of';
import { listedSeats } from './listed-seats';
import { usedSlots } from './used-slots';

const browsedRow = (lobby: Lobby, joinToken: string) => ({
  name: lobby.name,
  joinToken,
  admission: lobby.options.admission,
  allowUnlisted: lobby.options.allowUnlisted,
  joinable: lobbyJoinable(legacyPhaseOf(lobby.phase), usedSlots(lobby) >= lobby.options.maxSlots),
  seats: listedSeats(lobby),
});

export { browsedRow };
