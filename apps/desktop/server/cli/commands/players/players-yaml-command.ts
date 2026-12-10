/* @layer server @kind logic */
import type { MemberYaml } from '@archipelia/model';
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { fetchLobby } from '../../lobby-ref/fetch-lobby';
import { needWords } from '../../lobby-ref/need-words';
import { emitResult } from '../../output/emit-result';
import { withAdmin } from '../../target/with-admin';
import { saveYamlFile } from './save-yaml-file';

const playersYamlCommand: CommandSpec = {
  group: 'players',
  name: 'yaml',
  usage: 'yaml <lobby> <slot> [--out <file>]',
  summary: 'print the YAML of a slot, or save it to a file',
  flags: [{ name: 'out', value: '<file>', summary: 'write the YAML to this file (--yes overwrites)' }],
  run: async (context) => {
    if (!needWords(context, 'players yaml <lobby> <slot> [--out <file>]', 2)) return EXIT.usage;
    const wanted = (context.words[1] ?? '').toLowerCase();
    const outPath = context.flags.out;
    return withAdmin(context, async (client) => {
      const lobby = await fetchLobby(client, context.words[0] ?? '');
      const owner = lobby.members.find((member) => member.slots.some((slot) => slot.name.toLowerCase() === wanted));
      if (!owner) throw new Error(`No slot "${context.words[1]}" is in "${lobby.name}".`);
      const { slots } = (await client.call('member.yaml', { lobbyId: lobby.id, memberId: owner.id })) as MemberYaml;
      const slot = slots.find((entry) => entry.name.toLowerCase() === wanted);
      if (!slot?.yaml) throw new Error(`The server holds no YAML for slot "${context.words[1]}".`);
      const yaml = slot.yaml;
      if (outPath) await saveYamlFile(outPath, yaml, 'yes' in context.flags);
      return emitResult(context, { slot: slot.name, game: slot.game, yaml }, () => context.out(outPath ? `Saved the YAML of ${slot.name} to ${outPath}.` : yaml));
    });
  },
};

export { playersYamlCommand };
