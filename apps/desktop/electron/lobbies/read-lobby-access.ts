/* @layer electron-main @kind logic */
import { ACCESS_MODES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyAccess } from '../../src/lobbies/lobbies.type';
import { BAD_ACCESS } from './lobbies.constants';

const readLobbyAccess = (value: unknown): LobbyAccess => {
  if (typeof value !== 'object' || value === null || !('mode' in value) || !('passwordSet' in value)) throw new Error(BAD_ACCESS);
  const mode = ACCESS_MODES.find((known) => known === value.mode);
  if (!mode) throw new Error(BAD_ACCESS);
  return { mode, passwordSet: value.passwordSet === true };
};

export { readLobbyAccess };
