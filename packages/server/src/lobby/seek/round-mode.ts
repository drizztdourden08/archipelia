/* @layer core @kind logic */
import { PLACE_MODE_DEFAULT } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyPlaceMode, LobbyRound } from '@archipelia/model';

const roundMode = ({ placeMode }: LobbyRound): LobbyPlaceMode => placeMode ?? PLACE_MODE_DEFAULT;

export { roundMode };
