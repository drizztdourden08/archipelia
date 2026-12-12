/* @layer electron-main @kind logic */
import { openFolder } from '@drizztdourden08/brock-electron/main';
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { assertSafeName } from '@drizztdourden08/brock-core/storage';
import { APP_CHANNELS } from '../../src/ipc/contract.constants';
import { runJobId } from '@archipelia/model';
import { slotIdsOf } from '@archipelia/sessions/tracker';
import { loggedCall } from '../sessions/logged-call';
import { FAILED_CALL } from '../sessions/sessions.constants';

const sessionHandlers: HandlerGroup = {
  id: 'archipelia-sessions',
  register: (ctx) => {
    const { lobbies, live, roomSecret, runJobs, runs, sessionFiles, sessions } = ctx.services;
    ctx.handle(APP_CHANNELS.sessionsList, () => runs.newest());
    ctx.handle(APP_CHANNELS.sessionsRun, (_event, template) => sessions.run(template));
    ctx.handle(APP_CHANNELS.sessionsStart, (_event, sessionId, overrides) =>
      loggedCall(ctx.log, FAILED_CALL.start(String(sessionId)), () => live.start(sessionId, overrides)));
    ctx.handle(APP_CHANNELS.sessionsResume, (_event, id) =>
      loggedCall(ctx.log, FAILED_CALL.resume(String(id)), async () => {
        const safe = assertSafeName(id, 'session id');
        const lobbyId = (await runs.get(safe))?.lobbyId;
        if (lobbyId) await lobbies.dropGeneratedPassword(lobbyId);
        return sessions.resume(safe);
      }));
    ctx.handle(APP_CHANNELS.sessionsRunLobby, (_event, tabId) => live.run(tabId));
    ctx.handle(APP_CHANNELS.liveList, () => live.list());
    ctx.handle(APP_CHANNELS.liveClose, (_event, tabId, mode) => live.close(tabId, mode));
    ctx.handle(APP_CHANNELS.sessionsRoomPassword, async (_event, id) => {
      const ref = (await runs.get(assertSafeName(id, 'session id')))?.snapshot.server.passwordRef;
      return ref ? (await roomSecret(ref)) ?? null : null;
    });
    ctx.handle(APP_CHANNELS.sessionsStop, (_event, id) => sessions.stop(id));
    ctx.handle(APP_CHANNELS.sessionsCancel, (_event, id) => sessions.cancel(id));
    ctx.handle(APP_CHANNELS.sessionsCommand, (_event, id, cmd) => sessions.command(id, cmd));
    ctx.handle(APP_CHANNELS.sessionsLog, (_event, id) => sessions.logOf(id));
    ctx.handle(APP_CHANNELS.sessionsRemove, async (_event, id) => {
      const safe = assertSafeName(id, 'session id');
      await sessions.trackerClose(safe);
      await sessionFiles.remove(safe);
      await runs.remove(id);
    });
    ctx.handle(APP_CHANNELS.sessionsOpenOutput, async (_event, id) => {
      const safe = assertSafeName(id, 'session id');
      const session = await runs.get(safe);
      if (!session?.output) throw new Error('this run has no output folder');
      const opened = await openFolder(sessionFiles.path(`${safe}/output`));
      if (!opened.success) throw new Error(opened.error);
    });
    ctx.handle(APP_CHANNELS.sessionsItemTypes, (_event, id) => sessions.itemTypes(assertSafeName(id, 'session id')));
    ctx.handle(APP_CHANNELS.sessionsSavedChecks, (_event, id) => sessions.savedChecks(assertSafeName(id, 'session id')));
    ctx.handle(APP_CHANNELS.sessionsTracker, (_event, id) => sessions.trackerOpen(assertSafeName(id, 'session id')));
    ctx.handle(APP_CHANNELS.sessionsTrackerReach, (_event, id, checked) => sessions.trackerReach(assertSafeName(id, 'session id'), slotIdsOf(checked)));
    ctx.handle(APP_CHANNELS.sessionsShowJob, async (_event, id) => {
      if (ctx.jobs.list().some((job) => job.id === runJobId(id) && job.state === 'running')) return;
      const session = await runs.get(id);
      if (!session) throw new Error(`run ${id} is not in the list`);
      runJobs.replay(session, await sessionFiles.readText(`${assertSafeName(id, 'session id')}/generate.log`));
    });
  },
};

export { sessionHandlers };
