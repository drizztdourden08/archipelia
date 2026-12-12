/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { generatedRoomRef } from './generated-room-ref';
import { isGeneratedRoomPassword } from './is-generated-room-password';

const dropGeneratedPassword = async (ctx: LobbyContext, lobby: Lobby): Promise<void> => {
  const ref = generatedRoomRef(lobby.id);
  if (!isGeneratedRoomPassword(lobby, ref) || !lobby.sessionId) return;
  await ctx.deps.runner.dropPassword?.(lobby.sessionId, ref);
  if (isGeneratedRoomPassword(lobby, lobby.room?.passwordRef)) {
    ctx.publish(await ctx.book.commit(lobby.id, (draft) => {
      if (draft.room) delete draft.room.passwordRef;
    }));
  }
  await ctx.deps.forgetSecret?.(ref);
};

export { dropGeneratedPassword };
