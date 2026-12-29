/* @layer core @kind logic */
import type { BrowsedLobby } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { apOf } from './ap-of';
import { browsedRow } from './browsed-row';

const browsedLobby = (lobby: Lobby, joinToken: string): BrowsedLobby => ({ ...browsedRow(lobby, joinToken), engine: { ap: apOf(lobby) } });

export { browsedLobby };
