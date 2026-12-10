/* @layer server @kind logic */
import { lobbyActionCommand } from './lobby-action-command';

const lobbyLockCommand = lobbyActionCommand({
  name: 'lock', summary: 'lock a lobby so nobody new can join and the run can start', call: 'lobby.lock', done: (name) => `Locked lobby "${name}".`,
});

export { lobbyLockCommand };
