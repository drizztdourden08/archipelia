/* @layer core @kind logic */
import type { HostLogLine } from '@archipelia/hosts';
import { resumeBlock } from '@archipelia/model';
import type { Session } from '@archipelia/model';
import { hostSession } from './host-session';
import { resetRoomPassword } from './reset-room-password';
import { RESUME_TEXT } from './resume-run.constants';
import type { ResumeRun } from './resume-run.type';
import { SERVER_LINES } from './session-service.constants';

const resumableRun = async ({ deps }: ResumeRun, id: string): Promise<Session> => {
  const run = await deps.runs.get(id);
  if (!run) throw new Error(RESUME_TEXT.gone);
  const block = resumeBlock(run);
  if (block) throw new Error(block);
  return run;
};

const localPortOf = ({ snapshot, endpoint }: Session): number | undefined =>
  (snapshot.host.kind === 'local' ? endpoint?.port ?? snapshot.host.port : undefined);

const hostAgain = async (ctx: ResumeRun, stopped: Session, signal: AbortSignal): Promise<Session> => {
  const { deps, live, update, onExit } = ctx;
  const { id } = stopped;
  try {
    const history = await deps.files.readJson<HostLogLine[]>(`${id}/${SERVER_LINES}`, []).catch(() => []);
    const session = await update(stopped, { status: 'starting', error: undefined });
    const endpoint = await hostSession({ deps, live, signal, history, resuming: { previous: stopped.endpoint } }, session);
    const hosting = await update(session, { status: 'hosting', endpoint, hostingSince: Date.now() });
    live.get(id)?.host.onExit?.(() => onExit(id));
    await resetRoomPassword(live.get(id), hosting);
    return hosting;
  } catch (err) {
    await live.get(id)?.host.stop().catch(() => undefined);
    live.delete(id);
    const message = RESUME_TEXT.failed(err instanceof Error ? err.message : String(err), localPortOf(stopped));
    await update(stopped, { status: 'stopped', error: message });
    throw new Error(message, { cause: err });
  }
};

const resumeRun = (ctx: ResumeRun) => async (id: string): Promise<Session> => {
  const { live, pending } = ctx;
  if (live.has(id) || pending.has(id)) throw new Error(RESUME_TEXT.busy);
  const controller = new AbortController();
  pending.set(id, controller);
  try {
    return await hostAgain(ctx, await resumableRun(ctx, id), controller.signal);
  } finally {
    pending.delete(id);
  }
};

export { resumeRun };
