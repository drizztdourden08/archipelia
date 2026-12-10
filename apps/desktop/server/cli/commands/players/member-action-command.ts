/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { CommandSpec } from '../../cli.type';
import { runOnFetchedLobby } from '../../lobby-ref/run-on-fetched-lobby';
import { emitResult } from '../../output/emit-result';
import type { MemberAction } from './players.type';
import { resolveMember } from './resolve-member';

const memberActionCommand = (action: MemberAction): CommandSpec => ({
  group: 'players',
  name: action.name,
  usage: `${action.name} <lobby> <member>${action.reason ? ' [--reason <text>]' : ''}`,
  summary: action.summary,
  flags: action.reason ? [{ name: 'reason', value: '<text>', summary: 'the reason the member is shown' }] : [],
  run: (context) => runOnFetchedLobby(context, `players ${action.name} <lobby> <member>`, 2, async (client, lobby) => {
    const member = resolveMember(lobby, context.words[1] ?? '');
    const reason = action.reason && context.flags.reason ? { reason: context.flags.reason } : {};
    const result = (await client.call(action.call, { lobbyId: lobby.id, memberId: member.id, ...reason })) as AdminLobby;
    return emitResult(context, result, () => context.out(`${action.done} ${member.displayName} in "${lobby.name}".`));
  }),
});

export { memberActionCommand };
