/* @layer core @kind config */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyPlaceMode, LobbySeek } from '@archipelia/model';
import type { SeekRequest } from './seek.type';

const SEEK_REQUEST_TYPES: readonly string[] = ['round.begin', 'round.end', 'place.commit', 'place.reveal', 'place.seal', 'seek.found', 'seek.answer'];

const HOST_SEEK_TYPES: readonly string[] = ['round.begin', 'round.end'];

const PLACE_MODE_MESSAGES: Partial<Record<SeekRequest['type'], LobbyPlaceMode>> = { 'place.commit': 'commit', 'place.reveal': 'commit', 'seek.answer': 'commit', 'place.seal': 'seal' };

const RESCHEDULING_TYPES: readonly SeekRequest['type'][] = ['round.begin', 'place.seal'];

const SEALED_COMMITMENT = 'sealed';

const SEEK_DEFAULT: LobbySeek = { scores: [] };

const TOO_SOON: Failure = { code: 'too-soon', message: 'A seeker may claim once every two seconds.' };
const NOT_A_SEEK: Failure = { code: 'round-phase', message: 'This lobby runs no hide and seek.' };
const ROUND_ON: Failure = { code: 'round-phase', message: 'A round is already on.' };
const NO_ROUND: Failure = { code: 'round-phase', message: 'No round is on.' };
const OTHER_ROUND: Failure = { code: 'round-phase', message: 'This message names another round.', field: 'round' };
const FEW_PLAYERS: Failure = { code: 'round-phase', message: 'A round needs at least one hider and one seeker.' };
const BAD_HIDERS: Failure = { code: 'bad-message', message: 'Every hider must be a connected player of this lobby, named once.', field: 'hiders' };
const NOT_HIDER: Failure = { code: 'round-phase', message: 'Only a hider of this round may do this.' };
const NOT_SEEKER: Failure = { code: 'round-phase', message: 'Only a seeker of this round may do this.' };
const NOT_COMMITTED: Failure = { code: 'round-phase', message: 'This hider committed no place in this round.' };
const NO_CLAIM: Failure = { code: 'bad-message', message: 'This seeker made no claim on this hider.', field: 'seeker' };
const MODE_REFUSALS: Record<LobbyPlaceMode, Failure> = {
  commit: { code: 'round-phase', message: 'This lobby takes place commitments. Send place.commit and place.reveal.' },
  seal: { code: 'round-phase', message: 'This lobby seals places with the server, and the server judges every find.' },
};
const MISMATCH: Failure = { code: 'reveal-mismatch', message: 'The revealed place and salt do not match the commitment.' };

export {
  BAD_HIDERS, FEW_PLAYERS, HOST_SEEK_TYPES, MISMATCH, MODE_REFUSALS, NO_CLAIM, NO_ROUND, NOT_A_SEEK, NOT_COMMITTED, NOT_HIDER, NOT_SEEKER, OTHER_ROUND, PLACE_MODE_MESSAGES, RESCHEDULING_TYPES,
  ROUND_ON, SEALED_COMMITMENT, SEEK_DEFAULT, SEEK_REQUEST_TYPES, TOO_SOON,
};
