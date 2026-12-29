/* @layer core @kind config */
import type { LobbyState } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';

const LEGACY_PHASE: Record<Lobby['phase'], LobbyState['phase']> = {
  open: 'open', locked: 'locked', generating: 'generating', hosting: 'hosting', countdown: 'locked', running: 'locked', finished: 'locked', closed: 'closed', failed: 'failed',
};

const REJECTED = 'LobbyRejection';
const STORE_FAULT = 'LobbyStoreFault';
const STORE_FAULT_MESSAGE = 'the lobby store is not available';

const INTERRUPTED_GENERATION = 'The server stopped while it generated. Start again.';

export { INTERRUPTED_GENERATION, LEGACY_PHASE, REJECTED, STORE_FAULT, STORE_FAULT_MESSAGE };
