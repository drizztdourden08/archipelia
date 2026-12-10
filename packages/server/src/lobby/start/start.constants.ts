/* @layer core @kind config */
import type { LobbyPhase, SlotState } from '@archipelia/model';

const STARTABLE_PHASES: LobbyPhase[] = ['open', 'locked', 'failed'];

const NOT_READY_REASONS: Record<Exclude<SlotState, 'ok'>, string> = {
  uploading: 'is still uploading its files',
  checking: 'is still being checked',
  'waiting-consent': 'waits for the host to allow its world',
  refused: 'was refused',
};

const PENDING_REASON = 'waits for the host to approve its player';

const NOT_READY_FIX = 'Approve the player or allow the world, or remove that player or slot, then start again.';

const OUTPUT_SLOT = /_P(\d+)_(.+)$/;
const SKIPPED_OUTPUT = /\.archipelago$|_Spoiler\.txt$/;

const PASSWORD_BYTES = 9;

const ENGINE_STAGES = ['rolling', 'worlds', 'items', 'rules', 'fill', 'balance', 'output', 'archive', 'done'];

const GENERATE_SHARE = 0.8;

const GENERATE_TIMEOUT_MS = 60 * 60 * 1000;

const GENERATE_DISK_BYTES = 2 * 1024 * 1024 * 1024;
const HOSTING_FRACTION = 0.9;

const LOOPBACK_NAME = 'localhost';
const LOOPBACK_PREFIX = '127.';

export {
  ENGINE_STAGES, GENERATE_DISK_BYTES, GENERATE_SHARE, GENERATE_TIMEOUT_MS, HOSTING_FRACTION, LOOPBACK_NAME, LOOPBACK_PREFIX,
  NOT_READY_FIX, NOT_READY_REASONS, OUTPUT_SLOT, PASSWORD_BYTES, PENDING_REASON, SKIPPED_OUTPUT, STARTABLE_PHASES,
};
