/* @layer renderer-app @kind logic */
import type { LobbyServerStatus } from '../../../lobbies/lobbies.type';
import { ROOM_PASSWORDS_IN_MEMORY } from '../../../lobbies/lobbies.constants';
import { SERVER_DOWN, SERVER_DOWN_WHY, SERVER_STARTING } from './lobby-view.constants';

const serverNotice = (local: boolean, status: LobbyServerStatus | null): string | null => {
  if (!local || !status) return null;
  if (status.state === 'listening') return status.roomPasswords === 'memory' ? ROOM_PASSWORDS_IN_MEMORY : null;
  if (status.state === 'starting') return SERVER_STARTING;
  return status.error ? SERVER_DOWN_WHY(status.error) : SERVER_DOWN;
};

export { serverNotice };
