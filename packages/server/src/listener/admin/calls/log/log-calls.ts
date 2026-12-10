/* @layer core @kind logic */
import type { AdminHandler } from '../../admin.type';
import { adminParams } from '../../admin-params';
import { LOG_TAIL_LINES } from './log.constants';

const logCalls: Record<string, AdminHandler> = {
  'log.follow': async ({ service, tools }, request, session) => {
    const lobbyId = adminParams(request).text('lobbyId');
    const sessionId = (await service.get(lobbyId))?.sessionId;
    if (!sessionId) throw new Error(`the lobby ${lobbyId} has no room log yet`);
    session.follows.get(lobbyId)?.();
    const lines = (await tools.roomLog.lines(sessionId)).slice(-LOG_TAIL_LINES).map(({ at, text }) => ({ at, line: text }));
    session.follows.set(lobbyId, tools.roomLog.watch((id, { at, text }) => {
      if (id === sessionId) session.emit({ type: 'log.line', lobbyId, line: text, at });
    }));
    return { lines };
  },
  'log.unfollow': (_deps, request, session) => {
    const lobbyId = adminParams(request).text('lobbyId');
    session.follows.get(lobbyId)?.();
    session.follows.delete(lobbyId);
    return Promise.resolve({ lobbyId });
  },
};

export { logCalls };
