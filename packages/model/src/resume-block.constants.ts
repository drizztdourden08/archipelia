/* @layer core @kind config */
import type { SessionStatus } from './session.type';

const RESUMABLE_STATUSES: readonly SessionStatus[] = ['stopped', 'failed'];

const LIVE_STATUSES: readonly SessionStatus[] = ['starting', 'hosting'];

const RESUME_BLOCK = {
  live: 'This room is already running.',
  noSeed: 'This run has no seed to resume. Run again makes a new one.',
  notLocal: 'Only a room hosted on this computer can resume. Run again makes a new seed.',
} as const;

export { LIVE_STATUSES, RESUMABLE_STATUSES, RESUME_BLOCK };
