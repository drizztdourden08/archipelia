/* @layer server @kind logic */
import { lobbyActionCommand } from './lobby-action-command';

const lobbyUnlockCommand = lobbyActionCommand({
  name: 'unlock', summary: 'open a locked lobby again', call: 'lobby.unlock', done: (name) => `Unlocked lobby "${name}".`,
});

export { lobbyUnlockCommand };
