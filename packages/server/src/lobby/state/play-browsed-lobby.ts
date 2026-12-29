/* @layer core @kind logic */
import type { PlayBrowsedLobby } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { browsedRow } from './browsed-row';
import { engineRef } from './engine-ref';
import { playFactsOf } from './play-facts-of';

const playBrowsedLobby = (lobby: Lobby, joinToken: string): PlayBrowsedLobby => ({ ...browsedRow(lobby, joinToken), ...engineRef(lobby), ...playFactsOf(lobby) });

export { playBrowsedLobby };
