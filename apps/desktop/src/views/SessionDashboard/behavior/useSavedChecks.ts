/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import type { SavedChecks, Session } from '@archipelia/model';
import { logFailure } from '../../../hooks/log-failure';
import { useRunsStore } from '../../../stores/useRunsStore';
import { NO_SAVED, SAVED_FAILED } from './saved-checks.constants';

const useSavedChecks = (session: Session | null): readonly SavedChecks[] => {
  const id = session?.status === 'stopped' && session.output ? session.id : null;
  const saved = useRunsStore((s) => (id ? s.saved[id] : undefined));
  const loadSaved = useRunsStore((s) => s.loadSaved);
  useEffect(() => {
    if (id) loadSaved(id).catch((error: unknown) => logFailure(SAVED_FAILED, error));
  }, [id, loadSaved]);
  return saved ?? NO_SAVED;
};

export { useSavedChecks };
