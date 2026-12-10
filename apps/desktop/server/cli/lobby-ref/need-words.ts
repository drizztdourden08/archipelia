/* @layer server @kind logic */
import { SERVER_COMMAND } from '../cli.constants';
import type { CommandContext } from '../cli.type';

const needWords = (context: Pick<CommandContext, 'words' | 'err'>, usage: string, count: number): boolean => {
  if (context.words.length >= count) return true;
  context.err(`Usage: ${SERVER_COMMAND} ${usage}`);
  return false;
};

export { needWords };
