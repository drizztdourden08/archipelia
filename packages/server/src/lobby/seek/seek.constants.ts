/* @layer core @kind config */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbySeek } from '@archipelia/model';

const SEEK_REQUEST_TYPES: readonly string[] = ['round.begin', 'round.end', 'place.commit', 'place.reveal', 'seek.found', 'seek.answer'];

const SEEK_DEFAULT: LobbySeek = { scores: [] };

const NOT_A_SEEK: Failure = { code: 'round-phase', message: 'This lobby runs no hide and seek.' };
const ROUND_ON: Failure = { code: 'round-phase', message: 'A round is already on.' };
const NO_ROUND: Failure = { code: 'round-phase', message: 'No round is on.' };
const OTHER_ROUND: Failure = { code: 'round-phase', message: 'This message names another round.', field: 'round' };
const FEW_PLAYERS: Failure = { code: 'round-phase', message: 'A round needs at least one hider and one seeker.' };
const BAD_HIDERS: Failure = { code: 'bad-message', message: 'Every hider must be a player of this lobby, named once.', field: 'hiders' };
const NOT_HIDER: Failure = { code: 'round-phase', message: 'Only a hider of this round may do this.' };
const NOT_SEEKER: Failure = { code: 'round-phase', message: 'Only a seeker of this round may do this.' };
const NOT_COMMITTED: Failure = { code: 'round-phase', message: 'This hider committed no place in this round.' };
const NO_CLAIM: Failure = { code: 'bad-message', message: 'This seeker made no claim on this hider.', field: 'seeker' };
const MISMATCH: Failure = { code: 'reveal-mismatch', message: 'The revealed place and salt do not match the commitment.' };

export {
  BAD_HIDERS, FEW_PLAYERS, MISMATCH, NO_CLAIM, NO_ROUND, NOT_A_SEEK, NOT_COMMITTED, NOT_HIDER, NOT_SEEKER, OTHER_ROUND, ROUND_ON, SEEK_DEFAULT, SEEK_REQUEST_TYPES,
};
