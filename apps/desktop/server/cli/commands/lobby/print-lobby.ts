/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { CliContext } from '../../cli.type';
import { printPairs } from '../../output/print-pairs';
import { printTable } from '../../output/print-table';
import { optionPairs } from './option-pairs';

const printLobby = (context: Pick<CliContext, 'out'>, lobby: AdminLobby): void => {
  printPairs(context, [['id', lobby.id], ['name', lobby.name], ['phase', lobby.phase], ['invite code', lobby.code], ...optionPairs(lobby)]);
  context.out('');
  if (lobby.members.length === 0) {
    context.out('No member has joined yet.');
    return;
  }
  const rows = lobby.members.map((member) => [
    member.id, member.displayName, member.kind, member.admission,
    member.slots.length === 0 ? '-' : member.slots.map((slot) => `${slot.name} (${slot.game})`).join(', '),
  ]);
  printTable(context, ['MEMBER', 'NAME', 'KIND', 'ADMISSION', 'SLOTS'], rows);
};

export { printLobby };
