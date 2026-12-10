/* @layer server @kind logic */
import { EXIT } from '../cli.constants';
import type { CommandContext } from '../cli.type';

const emitResult = (context: Pick<CommandContext, 'json' | 'out'>, result: unknown, render: () => void): number => {
  if (context.json) context.out(JSON.stringify(result ?? null, null, 2));
  else render();
  return EXIT.ok;
};

export { emitResult };
