/* @layer server @kind logic */
import { lobbyActionCommand } from './lobby-action-command';

const lobbyCloseCommand = lobbyActionCommand({
  name: 'close',
  summary: 'close a lobby for good (needs --yes)',
  call: 'lobby.close',
  done: (name) => `Closed lobby "${name}".`,
  confirm: 'closes the lobby for good',
});

export { lobbyCloseCommand };
