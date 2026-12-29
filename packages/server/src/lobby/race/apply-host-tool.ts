/* @layer core @kind logic */
import type { Failure, RaceBegin } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { kindOf } from '../state/kind-of';
import { closeRace } from './close-race';
import { phaseRefused } from './phase-refused';
import { COUNTDOWN_MAX_MS, LONG_COUNTDOWN } from './race.constants';
import { raceOf } from './race-of';
import type { HostTool } from './race.type';

const begin = (draft: Lobby, { type, countdownMs, visibility }: RaceBegin, now: number): Failure | null => {
  if (draft.phase !== 'open') return phaseRefused(draft, type);
  if (countdownMs > COUNTDOWN_MAX_MS) return LONG_COUNTDOWN;
  if (kindOf(draft).room === 'archipelago') {
    draft.phase = 'generating';
    draft.race = { ...raceOf(draft), visibility, countdownMs };
    return null;
  }
  draft.phase = 'countdown';
  draft.race = { ...raceOf(draft), visibility, countdownMs, startAt: now + countdownMs };
  return null;
};

const cancel = (draft: Lobby): Failure | null => {
  if (draft.phase !== 'countdown') return phaseRefused(draft, 'race.cancel');
  const { lateJoin, visibility } = raceOf(draft);
  draft.phase = 'open';
  draft.race = { lateJoin, visibility };
  return null;
};

const end = (draft: Lobby, now: number): Failure | null => {
  if (draft.phase !== 'running' && draft.phase !== 'countdown') return phaseRefused(draft, 'race.end');
  closeRace(draft, now);
  return null;
};

const applyHostTool = (draft: Lobby, tool: HostTool, now: number): Failure | null => {
  switch (tool.type) {
    case 'race.begin':
      return begin(draft, tool, now);
    case 'race.cancel':
      return cancel(draft);
    case 'race.end':
      return end(draft, now);
    case 'race.late':
      draft.race = { ...raceOf(draft), lateJoin: tool.allow };
      return null;
    case 'member.remove':
      return null;
  }
};

export { applyHostTool };
