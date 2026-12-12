/* @layer core @kind logic */
import type { LobbyContext } from '../lobby-context.type';
import { dropGeneratedPassword } from './drop-generated-password';
import { roomResumed } from '../start/room-resumed';

const resumeRoom = async (ctx: LobbyContext, lobbyId: string) => {
  const lobby = await ctx.book.get(lobbyId);
  if (!lobby?.sessionId || lobby.room?.state !== 'stopped') throw new Error('this lobby has no stopped room to resume');
  await dropGeneratedPassword(ctx, lobby);
  const session = (await ctx.deps.runner.resume(lobby.sessionId));
  const fresh = await ctx.book.get(lobbyId);
  if (fresh) await roomResumed(ctx, fresh, session);
  return ctx.book.get(lobbyId);
};

export { resumeRoom };
