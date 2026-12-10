/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { CommandContext } from '../cli.type';

const printLogLines = (client: AdminClient, context: Pick<CommandContext, 'json' | 'out'>, lobbyId?: string): (() => void) =>
  client.on('log.line', (message) => {
    if (lobbyId !== undefined && message.lobbyId !== lobbyId) return;
    context.out(context.json ? JSON.stringify(message) : String(message.line ?? ''));
  });

export { printLogLines };
