/* @layer core @kind logic */
import { generatedRoomRef } from './generated-room-ref';
import type { PasswordOwner } from './is-generated-room-password.type';

const isGeneratedRoomPassword = (lobby: PasswordOwner, passwordRef: string | undefined): boolean =>
  Boolean(passwordRef) && !lobby.options.server.passwordRef && passwordRef === generatedRoomRef(lobby.id);

export { isGeneratedRoomPassword };
