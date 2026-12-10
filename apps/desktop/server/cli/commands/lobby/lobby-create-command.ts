/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { needWords } from '../../lobby-ref/need-words';
import { emitResult } from '../../output/emit-result';
import { withAdmin } from '../../target/with-admin';
import { createPairs } from './create-pairs';
import { parseLobbySet } from './parse-lobby-set';

const lobbyCreateCommand: CommandSpec = {
  group: 'lobby',
  name: 'create',
  usage: 'create <name> [options]',
  summary: 'make a lobby',
  flags: [
    { name: 'admission', value: 'open|approval|invite', summary: 'who may join (invite is open to people with the code and not listed)' },
    { name: 'seats', value: '<n>', summary: 'how many open seats the lobby has' },
    { name: 'spoiler', summary: 'write the full spoiler log (level 3)' },
    { name: 'race', summary: 'race mode' },
    { name: 'hint-cost', value: '<n>', summary: 'hint cost in percent of the locations' },
    { name: 'release-mode', value: '<mode>', summary: 'disabled, enabled, auto, auto-enabled or goal' },
    { name: 'collect-mode', value: '<mode>', summary: 'disabled, enabled, auto, auto-enabled or goal' },
    { name: 'remaining-mode', value: '<mode>', summary: 'disabled, enabled or goal' },
  ],
  run: async (context) => {
    if (!needWords(context, 'lobby create <name> [options]', 1)) return EXIT.usage;
    const name = context.words[0] ?? '';
    const params = parseLobbySet([`name=${name}`, ...createPairs(context.flags)]);
    return withAdmin(context, async (client) => {
      const lobby = (await client.call('lobby.create', params)) as AdminLobby;
      return emitResult(context, lobby, () => context.out(`Made lobby "${lobby.name}" (${lobby.id}). Invite code: ${lobby.code}`));
    });
  },
};

export { lobbyCreateCommand };
