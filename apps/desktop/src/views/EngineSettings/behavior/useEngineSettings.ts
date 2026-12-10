/* @layer renderer-app @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { confirmDelete, useJob, useKeyedGuard, useSettings, useText } from '@drizztdourden08/brock-react';
import { ENGINE_JOB } from '@archipelia/model';
import type { EngineEntry } from '@archipelia/model';
import { failWith } from '../../../hooks/fail-with';
import { useLoggedFailure } from '../../../hooks/useLoggedFailure';
import type { AppSettings } from '../../../settings.type';
import { useEngineStore } from '../../../stores/useEngineStore';
import { FAILURE } from '../EngineSettings.constants';
import type { Picked } from '../EngineSettings.type';
import { choicePlan } from './choice-plan';
import { chosenVersions } from './chosen-versions';
import { engineActions } from './engine-actions';
import { engineView } from './engine-view';
import { finishInstall } from './finish-install';
import { offerFirstRun } from './offer-first-run';
import { removeEngineConfirm } from './remove-engine-confirm';
import { setupProgress } from './setup-progress';

const useEngineSettings = () => {
  const { status, overview, refresh, setup, load, install, switchTo, remove } = useEngineStore();
  const { job, open } = useJob(ENGINE_JOB);
  const text = useText();
  const { guard, isBusy, lastError } = useKeyedGuard();
  const { settings, patch } = useSettings<AppSettings>();
  const [picked, setPicked] = useState<Picked>({});

  useEffect(() => {
    void refresh();
    void guard('load', failWith(FAILURE.overview, () => load()));
  }, [refresh, load, guard]);

  const view = engineView(status);
  const failure = useLoggedFailure(view.error, FAILURE.setup);
  const chosen = useMemo(() => chosenVersions(overview, picked), [overview, picked]);
  const plan = useMemo(() => choicePlan(overview, chosen), [overview, chosen]);
  const busy = view.building || isBusy('apply') || isBusy('remove');
  const actions = useMemo(
    () => engineActions({ ready: view.ready, building: view.building, setup, refresh, showProgress: job ? open : undefined }),
    [view.ready, view.building, setup, refresh, job, open],
  );

  const pickAp = useCallback((ap: string) => setPicked((current) => ({ ...current, ap })), []);
  const pickPython = useCallback((python: string) => setPicked((current) => ({ ...current, python })), []);
  const check = useCallback(() => { void guard('check', failWith(FAILURE.overview, () => load(true))); }, [guard, load]);

  const apply = useCallback(() => {
    if (plan.kind === 'none') return;
    void guard('apply', failWith(FAILURE.apply, async () => {
      if (plan.kind === 'switch') await switchTo(plan.id);
      else await finishInstall(await install(plan.choice), { ap: plan.choice.ap, switchTo, install });
    }));
  }, [guard, plan, switchTo, install]);

  const setCheckAtStart = useCallback((on: boolean) => patch({ engineCheckAtStart: on }), [patch]);

  const switchEngine = useCallback((id: string) => { void guard('apply', failWith(FAILURE.apply, () => switchTo(id))); }, [guard, switchTo]);

  const removeEngine = useCallback((engine: EngineEntry) => {
    const wasActive = engine.id === overview?.active?.id;
    void confirmDelete(removeEngineConfirm(engine, wasActive)).then(async (confirmed) => {
      if (!confirmed) return;
      const removed = await guard('remove', failWith(FAILURE.remove, async () => { await remove(engine.id); return true; }));
      if (removed && wasActive) await guard('offer', failWith(FAILURE.apply, () => offerFirstRun(settings)));
    });
  }, [guard, remove, overview, settings]);

  return {
    overview, chosen, plan, busy, lastError, view, failure, actions, progress: setupProgress(job, text),
    checking: isBusy('check'),
    checkAtStart: settings.engineCheckAtStart,
    setCheckAtStart,
    pickAp, pickPython, check, apply, switchEngine, removeEngine,
  };
};

export { useEngineSettings };
