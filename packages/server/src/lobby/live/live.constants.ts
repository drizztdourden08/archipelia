/* @layer core @kind config */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyPlayKind } from '@archipelia/model';

const LIVE_REQUEST_TYPES: readonly string[] = ['live.send', 'picture.send', 'relay.send'];

const LIVE_PLAYS: readonly LobbyPlayKind[] = ['seek', 'together'];

const NO_LIVE: Failure = { code: 'bad-message', message: 'Live frames, pictures, messages and the event table run only in seek and together lobbies.' };

const NO_SUCH_PLAYER: Failure = { code: 'bad-message', message: 'No other player of this lobby has this id.', field: 'to' };

export { LIVE_PLAYS, LIVE_REQUEST_TYPES, NO_LIVE, NO_SUCH_PLAYER };
