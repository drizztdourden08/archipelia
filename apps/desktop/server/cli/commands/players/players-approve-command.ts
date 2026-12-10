/* @layer server @kind logic */
import { memberActionCommand } from './member-action-command';

const playersApproveCommand = memberActionCommand({
  name: 'approve', summary: 'approve a member who waits for the host', call: 'member.approve', done: 'Approved', reason: false,
});

export { playersApproveCommand };
