/* @layer server @kind logic */
import type { CommandSpec } from '../../cli.type';
import { runOnFetchedLobby } from '../../lobby-ref/run-on-fetched-lobby';
import { emitResult } from '../../output/emit-result';
import { printTable } from '../../output/print-table';
import { consentText } from './consent-text';

const worldsListCommand: CommandSpec = {
  group: 'worlds',
  name: 'list',
  usage: 'list <lobby>',
  summary: 'show the allowed games and the uploaded worlds with their trust and consent',
  flags: [],
  run: (context) => runOnFetchedLobby(context, 'worlds list <lobby>', 1, (_client, lobby) => {
    const allowedGames = lobby.options.allowedGames ?? [];
    return emitResult(context, { allowedGames, worlds: lobby.worlds }, () => {
      context.out(`Allowed games: ${allowedGames.length > 0 ? allowedGames.join(', ') : 'any'}`);
      if (lobby.worlds.length === 0) context.out('No world was uploaded.');
      else {
        printTable(context, ['GAME', 'VERSION', 'SHA256', 'TRUST', 'CONSENT'], lobby.worlds.map((world) => [
          world.game, world.worldVersion, world.sha256.slice(0, 12), world.trust.level, consentText(world),
        ]));
      }
    });
  }),
};

export { worldsListCommand };
