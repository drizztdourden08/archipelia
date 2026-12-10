/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { settleLobby } from '../checks/settle-lobby';
import type { LobbyContext } from '../lobby-context.type';
import { sendApproved } from '../member/send-approved';
import { canStart } from './can-start';
import { notReadySlots } from './not-ready-slots';
import { participants } from './participants';
import { runLobby } from './run-lobby';
import { NOT_READY_FIX } from './start.constants';
import type { StartedRun } from './start.type';

const refuseNotReady = (lobby: Lobby) => {
  const waiting = notReadySlots(lobby);
  if (waiting.length === 0) return;
  const count = waiting.length === 1 ? 'A slot is' : `${waiting.length} slots are`;
  throw new Error(`The room did not start. ${count} not ready: ${waiting.join('; ')}. ${NOT_READY_FIX}`);
};

const startLobby = async (ctx: LobbyContext, lobbyId: string): Promise<StartedRun> => {
  const before = await ctx.book.get(lobbyId);
  if (!before) throw new Error(`no lobby has the id ${lobbyId}`);
  if (!canStart(ctx, before)) throw new Error(`the lobby is ${before.phase} and cannot start`);
  await settleLobby(ctx, lobbyId);
  const lobby = await ctx.book.commit(lobbyId, (draft) => {
    if (!canStart(ctx, draft)) throw new Error(`the lobby is ${draft.phase} and cannot start`);
    if (participants(draft).length === 0) throw new Error('no slot is ready to play');
    refuseNotReady(draft);
    draft.phase = 'generating';
    delete draft.failure;
  });
  ctx.publish(lobby);
  sendApproved(ctx.hub, lobby, { type: 'lobby.progress', phase: 'generating', step: 'generate', fraction: 0 });
  const finished = runLobby(ctx, lobby);
  finished.catch((error: unknown) => ctx.deps.log(`lobby ${lobby.name}: the run did not finish: ${String(error)}`));
  return { lobby, finished };
};

export { startLobby };
