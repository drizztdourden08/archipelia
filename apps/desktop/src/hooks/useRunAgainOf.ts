/* @layer renderer-app @kind hook */
import { useCallback } from 'react';
import type { Session } from '@archipelia/model';
import { appApi } from '../ipc/app-api';
import { overridesOfRun } from '../live/overrides-of-run';
import { showTab } from '../live/show-tab';
import { againPlan } from '../runs/again-plan';
import { RUN_AGAIN_FAILED } from '../runs/runs.constants';
import { savedSessionOf } from '../runs/saved-session-of';
import { useLibraryStore } from '../stores/useLibraryStore';
import { useLiveStore } from '../stores/useLiveStore';
import { RUN_AGAIN_GONE } from './lobby-hooks.constants';
import { logFailure } from './log-failure';
import { useSessionStart } from './useSessionStart';

const useRunAgainOf = () => {
  const templates = useLibraryStore((state) => state.templates);
  const tabs = useLiveStore((state) => state.tabs);
  const startSession = useSessionStart();

  const again = useCallback(async (run: Session): Promise<void> => {
    const plan = againPlan(run, tabs);
    if (plan.kind === 'blocked') throw new Error(plan.reason);
    if (plan.kind === 'resume') {
      await appApi().sessionsResume(run.id);
      showTab(plan.tabId);
      return;
    }
    const saved = savedSessionOf(templates, run);
    if (!saved) throw new Error(RUN_AGAIN_GONE);
    const tab = await startSession({ template: saved, overrides: overridesOfRun(run) });
    if (tab) showTab(tab.tabId);
  }, [startSession, tabs, templates]);

  return useCallback((run: Session): Promise<void> => again(run).catch((err: unknown) => {
    logFailure(RUN_AGAIN_FAILED, err);
    throw err;
  }), [again]);
};

export { useRunAgainOf };
