/* @layer core @kind config */
import type { RaceReportKind } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyPhase } from '@archipelia/model';

const OWN_COPY_SLOT = 'Racer';
const SLOT_NAME_MAX = 16;
const SLOT_NAME_UNSAFE = /[^A-Za-z0-9 _-]/g;
const RACE_SEED_MAX = 2_147_483_647;
const DIGITS_ONLY = /^\d{1,18}$/;
const ROOM_REPORTS: readonly RaceReportKind[] = ['progress', 'finished'];
const CHECKS_INDEX = 0;
const ROOM_PROBE_HOST = '0.0.0.0';
const LAST_PORT = 65535;
const RACE_ROOM_PHASES: readonly LobbyPhase[] = ['countdown', 'running', 'finished'];

export { CHECKS_INDEX, DIGITS_ONLY, LAST_PORT, OWN_COPY_SLOT, RACE_ROOM_PHASES, RACE_SEED_MAX, ROOM_PROBE_HOST, ROOM_REPORTS, SLOT_NAME_MAX, SLOT_NAME_UNSAFE };
