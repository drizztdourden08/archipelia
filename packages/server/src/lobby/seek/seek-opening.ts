/* @layer core @kind logic */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { isSeekRoom } from './is-seek-room';
import { roundNews } from './round-news';

const seekOpening = (lobby: Lobby, member: LobbyMember, now: number): PlayServerMessage[] =>
  isSeekRoom(lobby) && member.protocol === PLAY_PROTOCOL_VERSION ? roundNews(lobby, now) : [];

export { seekOpening };
