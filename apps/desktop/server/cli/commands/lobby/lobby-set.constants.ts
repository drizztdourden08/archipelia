/* @layer server @kind config */
import type { SettingEntry, WholeRange } from './lobby-set.type';

const RANGES: Record<'openSeats' | 'maxSlots' | 'hintCost' | 'autoShutdownMinutes' | 'port' | 'spoiler', WholeRange> = {
  openSeats: { min: 0, max: 64 },
  maxSlots: { min: 1, max: 500 },
  hintCost: { min: 0, max: 100 },
  autoShutdownMinutes: { min: 0, max: 525600 },
  port: { min: 1024, max: 65535 },
  spoiler: { min: 0, max: 3 },
};

const ADMISSION_WORDS: Record<string, SettingEntry[]> = {
  open: [{ path: ['options', 'admission'], value: 'open' }],
  approval: [{ path: ['options', 'admission'], value: 'host-approval' }],
  'host-approval': [{ path: ['options', 'admission'], value: 'host-approval' }],
  invite: [{ path: ['options', 'admission'], value: 'open' }, { path: ['options', 'listed'], value: false }],
};

const FLAG_WORDS: Record<string, boolean> = { true: true, yes: true, on: true, false: false, no: false, off: false };

const TEXT_LIMIT = 200;

const GAME_LIMIT = 200;

export { ADMISSION_WORDS, FLAG_WORDS, GAME_LIMIT, RANGES, TEXT_LIMIT };
