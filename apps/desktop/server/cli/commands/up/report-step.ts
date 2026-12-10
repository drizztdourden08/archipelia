/* @layer server @kind logic */
import type { CommandContext } from '../../cli.type';

const reportStep = (context: Pick<CommandContext, 'json' | 'out'>, step: string, message: string, extra: Record<string, unknown> = {}): void => {
  context.out(context.json ? JSON.stringify({ step, message, ...extra }) : `${step}: ${message}`);
};

export { reportStep };
