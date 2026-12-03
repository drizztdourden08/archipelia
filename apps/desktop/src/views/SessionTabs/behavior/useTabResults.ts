/* @layer renderer-app @kind hook */
import { useCallback, useState } from 'react';
import { resumeBlock } from '@archipelia/model';
import type { Session } from '@archipelia/model';
import { useRunAgainOf } from '../../../hooks/useRunAgainOf';
import { RESULTS_TEXT } from '../SessionTabs.constants';

const useTabResults = (run: Session) => {
  const again = useRunAgainOf();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const label = resumeBlock(run) ? RESULTS_TEXT.again : RESULTS_TEXT.resume;

  const runAgain = useCallback(() => {
    setBusy(true);
    setError(null);
    again(run).catch((err: Error) => setError(err.message)).finally(() => setBusy(false));
  }, [again, run]);

  return { busy, error, label, runAgain };
};

export { useTabResults };
