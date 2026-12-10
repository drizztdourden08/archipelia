/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { printLogLines } from '../../progress/print-log-lines';
import { untilInterrupt } from './until-interrupt';
import { withLobby } from './with-lobby';

type LogLine = { at?: number; line: string };

const roomLogsCommand: CommandSpec = {
  group: 'room',
  name: 'logs',
  usage: 'logs <lobby> [--follow]',
  summary: 'show the last lines of the room log',
  flags: [{ name: 'follow', summary: 'keep printing new lines until Ctrl+C' }],
  run: (context) => withLobby(context, 'room logs <lobby> [--follow]', async (client, lobby) => {
    const { lines } = (await client.call('log.follow', { lobbyId: lobby.id })) as { lines: LogLine[] };
    if (!('follow' in context.flags)) {
      await client.call('log.unfollow', { lobbyId: lobby.id });
      return emitResult(context, lines, () => lines.forEach((entry) => context.out(entry.line)));
    }
    lines.forEach((entry) => context.out(context.json ? JSON.stringify({ lobbyId: lobby.id, ...entry }) : entry.line));
    const off = printLogLines(client, context, lobby.id);
    await untilInterrupt();
    off();
    await client.call('log.unfollow', { lobbyId: lobby.id });
    return EXIT.ok;
  }),
};

export { roomLogsCommand };
