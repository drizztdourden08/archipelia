/* @layer core @kind logic */
import { ROOM_SECRET_PREFIX } from '../lobby.constants';

const generatedRoomRef = (lobbyId: string): string => `${ROOM_SECRET_PREFIX}${lobbyId}`;

export { generatedRoomRef };
