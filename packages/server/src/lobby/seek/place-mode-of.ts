/* @layer core @kind logic */
import { PLACE_MODE_DEFAULT, PLACE_MODE_OPTION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyPlaceMode } from '@archipelia/model';

const placeModeOf = ({ setup }: Lobby): LobbyPlaceMode => {
  const value = setup?.options.find((option) => option.name === PLACE_MODE_OPTION)?.value;
  return value === 'seal' ? 'seal' : PLACE_MODE_DEFAULT;
};

export { placeModeOf };
