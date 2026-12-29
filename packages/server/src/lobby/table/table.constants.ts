/* @layer core @kind config */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import { EVENT_BODY_MAX_BYTES, KEEPER_EVERY_KIND } from '@drizztdourden08/archipelia-lobby-protocol';

const TABLE_REQUEST_TYPES: readonly string[] = ['event.append', 'table.keeper'];

const DEFAULT_KINDS: readonly string[] = [KEEPER_EVERY_KIND];

const NO_EVENTS: Failure = { code: 'bad-message', message: 'Declare events.v1 in hello to use the event table.' };
const NOT_KEEPER: Failure = { code: 'not-keeper', message: 'Only the keeper of the table may add events of this kind.', field: 'kind' };
const TABLE_FULL: Failure = { code: 'table-full', message: 'The event table of this lobby is full.' };
const BODY_TOO_LARGE: Failure = { code: 'bad-message', message: `An event body takes at most ${EVENT_BODY_MAX_BYTES} bytes as JSON.`, field: 'body' };
const BAD_KEEPER: Failure = { code: 'bad-message', message: 'The keeper must be an approved player of this lobby.', field: 'keeper' };

export { BAD_KEEPER, BODY_TOO_LARGE, DEFAULT_KINDS, NO_EVENTS, NOT_KEEPER, TABLE_FULL, TABLE_REQUEST_TYPES };
