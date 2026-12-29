/* @layer protocol @kind config */
import type { ErrorRule } from './error-rules.type';
import { CLOSE_CODES } from './close-codes.constants';
import { ERROR_RULES } from './error-rules.constants';

const PLAY_ERROR_RULES = {
  ...ERROR_RULES,
  'open-refused': { fatal: 'always', close: CLOSE_CODES.forbidden },
  'password-needed': { fatal: 'never', close: null },
  'password-wrong': { fatal: 'always', close: CLOSE_CODES.forbidden },
  'game-mismatch': { fatal: 'before-welcome', close: CLOSE_CODES.versionConflict },
  'auth-failed': { fatal: 'always', close: CLOSE_CODES.forbidden },
  'build-failed': { fatal: 'always', close: CLOSE_CODES.forbidden },
  'build-unknown': { fatal: 'always', close: CLOSE_CODES.forbidden },
  'not-host': { fatal: 'never', close: null },
  'race-phase': { fatal: 'never', close: null },
  'setup-refused': { fatal: 'never', close: null },
  'round-phase': { fatal: 'never', close: null },
  'too-soon': { fatal: 'never', close: null },
  'reveal-mismatch': { fatal: 'never', close: null },
  'name-taken': { fatal: 'before-welcome', close: CLOSE_CODES.forbidden },
  'not-keeper': { fatal: 'never', close: null },
  'table-full': { fatal: 'never', close: null },
} satisfies Record<string, ErrorRule>;

const PLAY_ERROR_CODE_LIST = Object.keys(PLAY_ERROR_RULES);

export { PLAY_ERROR_CODE_LIST, PLAY_ERROR_RULES };
