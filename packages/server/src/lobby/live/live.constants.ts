/* @layer core @kind config */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyPlayKind } from '@archipelia/model';

const LIVE_REQUEST_TYPES: readonly string[] = ['live.send', 'picture.send'];

const LIVE_PLAYS: readonly LobbyPlayKind[] = ['seek', 'together'];

const NO_LIVE: Failure = { code: 'bad-message', message: 'Live frames and pictures run only in seek and together lobbies.' };

export { LIVE_PLAYS, LIVE_REQUEST_TYPES, NO_LIVE };
