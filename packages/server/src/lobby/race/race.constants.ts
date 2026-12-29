/* @layer core @kind config */
import type { Failure, RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyPhase, LobbyRace, LobbyRacerState } from '@archipelia/model';

const RACE_PHASES: readonly LobbyPhase[] = ['countdown', 'running', 'finished'];
const LATE_PHASES: readonly LobbyPhase[] = ['countdown', 'running'];
const RACE_DONE_STATES: readonly LobbyRacerState[] = ['finished', 'forfeit', 'removed'];
const RACE_DEFAULT: LobbyRace = { lateJoin: false, visibility: 'all' };
const COUNTDOWN_MAX_MS = 24 * 60 * 60 * 1000;
const FINAL_REPORT_KINDS: readonly RaceReport['kind'][] = ['finished', 'forfeit'];

const NOT_A_RACE: Failure = { code: 'race-phase', message: 'This lobby runs no race.' };
const TOO_SOON: Failure = { code: 'race-phase', message: 'A race report comes at most once a second.' };
const NOT_HOST: Failure = { code: 'not-host', message: 'Only the host may do this.' };
const LONG_COUNTDOWN: Failure = { code: 'bad-message', field: 'countdownMs', message: 'The countdown is at most one day.' };
const NO_PROOF_ASKED: Failure = { code: 'bad-message', field: 'type', message: 'No identity proof is asked of this member.' };
const WRONG_PROOF: Failure = { code: 'auth-failed', message: 'The identity proof does not match the key in hello.' };
const UNPROVEN: Failure = { code: 'auth-failed', message: 'This member must prove its identity before a race message.' };
const UNSIGNED: Failure = { code: 'auth-failed', message: 'A race message needs a counter above the last one and a signature.' };
const BAD_SIGNATURE: Failure = { code: 'auth-failed', message: 'The race message signature does not match.' };
const OTHER_KEY: Failure = { code: 'auth-failed', message: 'This player joined with another identity key.' };

export {
  BAD_SIGNATURE, COUNTDOWN_MAX_MS, FINAL_REPORT_KINDS, LATE_PHASES, LONG_COUNTDOWN, NO_PROOF_ASKED, NOT_A_RACE, NOT_HOST, OTHER_KEY,
  RACE_DEFAULT, RACE_DONE_STATES, RACE_PHASES, TOO_SOON, UNPROVEN, UNSIGNED, WRONG_PROOF,
};
