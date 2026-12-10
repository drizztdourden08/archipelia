/* @layer server @kind logic */
import { memberActionCommand } from './member-action-command';

const playersRefuseCommand = memberActionCommand({
  name: 'refuse', summary: 'refuse a member who waits for the host', call: 'member.refuse', done: 'Refused', reason: true,
});

export { playersRefuseCommand };
