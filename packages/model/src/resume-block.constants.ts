/* @layer core @kind config */
import type { SessionStatus } from './session.type';

const RESUMABLE_STATUSES: readonly SessionStatus[] = ['stopped', 'failed'];

const LIVE_STATUSES: readonly SessionStatus[] = ['starting', 'hosting'];

const RESUME_BLOCK = {
  live: 'This room is already running.',
  noSeed: 'This run has no seed to resume. Run again makes a new one.',
  noRoom: 'This run has no archipelago.gg room to wake. Run again makes a new one.',
} as const;

export { LIVE_STATUSES, RESUMABLE_STATUSES, RESUME_BLOCK };
