/* @layer server @kind logic */
import { memberActionCommand } from './member-action-command';

const playersKickCommand = memberActionCommand({
  name: 'kick', summary: 'remove a member and their slots from a lobby', call: 'member.remove', done: 'Removed', reason: true,
});

export { playersKickCommand };
