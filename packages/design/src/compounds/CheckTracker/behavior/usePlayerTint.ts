/* @layer renderer-app @kind hook */
import { useContext } from 'react';
import { AVATAR_TINTS } from '../CheckTracker.constants';
import { PlayerTints } from './player-tints';

const usePlayerTint = (): ((name: string) => string) => {
  const names = useContext(PlayerTints);
  return (name) => AVATAR_TINTS[Math.max(names.indexOf(name), 0) % AVATAR_TINTS.length] ?? AVATAR_TINTS[0];
};

export { usePlayerTint };
