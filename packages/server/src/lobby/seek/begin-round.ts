/* @layer core @kind logic */
import type { Failure, RoundBegin } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { nextHiders } from './next-hiders';
import { placeModeOf } from './place-mode-of';
import { BAD_HIDERS, FEW_PLAYERS, ROUND_ON } from './seek.constants';
import { seekOf } from './seek-of';
import { seekPlayers } from './seek-players';
import { seekRulesOf } from './seek-rules-of';
import type { SeekStep } from './seek.type';

const beginRound = (draft: Lobby, { hiders: named, hideMs, seekMs }: RoundBegin, { now, connected }: SeekStep): Failure | null => {
  if (draft.phase !== 'open') return ROUND_ON;
  const players = seekPlayers(draft, connected);
  const hiders = named ?? nextHiders(draft, players);
  if (new Set(hiders).size !== hiders.length || hiders.some((hider) => !players.includes(hider))) return BAD_HIDERS;
  const seekers = players.filter((player) => !hiders.includes(player));
  if (hiders.length === 0 || seekers.length === 0) return FEW_PLAYERS;
  const seek = seekOf(draft);
  const hideEndsAt = now + hideMs;
  draft.seek = {
    scores: seek.scores,
    round: {
      number: (seek.round?.number ?? 0) + 1, placeMode: placeModeOf(draft), ...seekRulesOf(draft), hiders, seekers, startedAt: now, hideEndsAt,
      ...(seekMs === undefined ? {} : { seekEndsAt: hideEndsAt + seekMs }),
      commits: [], claims: [], reveals: [],
    },
  };
  draft.phase = 'running';
  return null;
};

export { beginRound };
