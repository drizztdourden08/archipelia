/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { ROOM_SECRET_PREFIX } from '../lobby.constants';

const generatedRoomRef = (lobbyId: string): string => `${ROOM_SECRET_PREFIX}${lobbyId}`;

const isGeneratedRoomPassword = (lobby: Pick<Lobby, 'id' | 'options'>, passwordRef: string | undefined): boolean =>
  Boolean(passwordRef) && !lobby.options.server.passwordRef && passwordRef === generatedRoomRef(lobby.id);

export { generatedRoomRef, isGeneratedRoomPassword };
