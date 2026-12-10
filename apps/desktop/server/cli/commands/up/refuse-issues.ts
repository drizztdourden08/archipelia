/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandContext } from '../../cli.type';
import { reportStep } from './report-step';

const refuseIssues = (context: CommandContext, issues: readonly string[]): number => {
  if (context.json) reportStep(context, 'players', 'The player files have problems.', { ok: false, issues });
  else {
    context.err('Nothing was changed for these players. Fix these problems first:');
    issues.forEach((issue) => context.err(issue));
  }
  return EXIT.failed;
};

export { refuseIssues };
