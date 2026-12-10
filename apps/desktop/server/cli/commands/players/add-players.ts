/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { EXIT } from '../../cli.constants';
import type { CommandContext } from '../../cli.type';
import { resolveLobby } from '../../lobby-ref/resolve-lobby';
import { emitResult } from '../../output/emit-result';
import { checkYamlFiles } from './check-yaml-files';
import { readYamlFiles } from './read-yaml-files';

const addPlayers = async (
  client: AdminClient, context: Pick<CommandContext, 'json' | 'out' | 'err'>, request: { lobby: string; path: string; displayName?: string },
): Promise<number> => {
  const files = await readYamlFiles(request.path);
  const { id } = await resolveLobby(client, request.lobby);
  const report = await checkYamlFiles(client, files);
  if (!report.ok) {
    emitResult(context, report, () => {
      context.err('No player was added. Fix these problems first:');
      report.issues.forEach((issue) => context.err(issue));
    });
    return EXIT.failed;
  }
  const displayName = request.displayName ? { displayName: request.displayName } : {};
  const lobby = (await client.call('host.slot.add', { lobbyId: id, slots: report.slots, ...displayName })) as AdminLobby;
  return emitResult(context, lobby, () => context.out(`Added ${report.slots.map((slot) => `${slot.name} (${slot.game})`).join(', ')} to "${lobby.name}".`));
};

export { addPlayers };
