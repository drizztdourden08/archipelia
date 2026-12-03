/* @layer renderer-app @kind logic */
import { resumeBlock } from '@archipelia/model';
import type { Session } from '@archipelia/model';
import type { LiveTab } from '../live/live.type';
import type { AgainPlan } from './again-plan.type';
import { HELD_ROOM } from './runs.constants';

const againPlan = (run: Session, tabs: readonly LiveTab[]): AgainPlan => {
  const held = tabs.find((tab) => tab.runId === run.id);
  if (!held || run.status !== 'stopped') return { kind: 'new' };
  return resumeBlock(run) ? { kind: 'blocked', reason: HELD_ROOM } : { kind: 'resume', tabId: held.tabId };
};

export { againPlan };
