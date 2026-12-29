/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { kindOf } from '../state/kind-of';
import { STARTABLE_PHASES } from './start.constants';

const roomIsLive = (ctx: LobbyContext, lobby: Lobby): boolean =>
  lobby.room?.state === 'hosting' && lobby.sessionId !== undefined && ctx.deps.runner.running(lobby.sessionId);

const hostsTogether = (lobby: Lobby): boolean => {
  const { play, room } = kindOf(lobby);
  return play === 'together' && room === 'archipelago';
};

const canStart = (ctx: LobbyContext, lobby: Lobby): boolean =>
  hostsTogether(lobby) && (STARTABLE_PHASES.includes(lobby.phase) || (lobby.phase === 'hosting' && !roomIsLive(ctx, lobby)));

export { canStart };
