/* @layer core @kind logic */
import type { LobbyState } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { LEGACY_PHASE } from './state.constants';

const legacyPhaseOf = (phase: Lobby['phase']): LobbyState['phase'] => LEGACY_PHASE[phase];

export { legacyPhaseOf };
