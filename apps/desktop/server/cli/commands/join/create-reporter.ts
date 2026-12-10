/* @layer server @kind logic */
import type { CommandContext } from '../../cli.type';
import { LINES } from './join.constants';
import type { JoinReport, Line } from './join.type';

const createReporter = (context: Pick<CommandContext, 'json' | 'out'>) => (event: JoinReport): void => {
  const render = LINES[event.event] as Line;
  const text = context.json ? JSON.stringify(event) : render(event);
  if (text !== undefined) context.out(text);
};

export { createReporter };
