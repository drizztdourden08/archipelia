/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { fetchLobby } from '../../lobby-ref/fetch-lobby';
import { needWords } from '../../lobby-ref/need-words';
import { emitResult } from '../../output/emit-result';
import { printTable } from '../../output/print-table';
import { withAdmin } from '../../target/with-admin';

const playersListCommand: CommandSpec = {
  group: 'players',
  name: 'list',
  usage: 'list <lobby>',
  summary: 'list the members of a lobby and their slots',
  flags: [],
  run: async (context) => {
    if (!needWords(context, 'players list <lobby>', 1)) return EXIT.usage;
    return withAdmin(context, async (client) => {
      const { members } = await fetchLobby(client, context.words[0] ?? '');
      return emitResult(context, members, () => {
        const rows = members.flatMap((member) => {
          const lead = [member.id, member.displayName, member.admission];
          return member.slots.length === 0
            ? [[...lead, '-', '-', '-']]
            : member.slots.map((slot) => [...lead, slot.name, slot.game, slot.reason ? `${slot.state}: ${slot.reason}` : slot.state]);
        });
        if (rows.length === 0) context.out('No member has joined yet.');
        else printTable(context, ['MEMBER', 'NAME', 'ADMISSION', 'SLOT', 'GAME', 'STATE'], rows);
      });
    });
  },
};

export { playersListCommand };
