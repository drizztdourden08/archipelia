/* @layer server @kind logic */
import { lobbyActionCommand } from './lobby-action-command';

const lobbyRotateCommand = lobbyActionCommand({
  name: 'rotate',
  summary: 'make a new invite token; the old one stops working',
  call: 'lobby.token.rotate',
  done: (name, lobby) => `Lobby "${name}" has a new invite. Code: ${lobby.code}, join token: ${lobby.joinToken ?? 'none'}`,
});

export { lobbyRotateCommand };
