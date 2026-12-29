/* @layer core @kind logic */
import type { Session } from '@archipelia/model';
import { join } from 'node:path';
import type { HostRun } from './host-session.type';
import type { LiveSession } from './service-deps.type';
import { MAX_LOG_LINES } from './host-session.constants';
import { bakesPassword } from './bakes-password';
import { roomPasswordOf } from './room-password';
import { pickHostEngine } from '../engine/pick-host-engine';
import type { HostEngine } from '../engine/pick-host-engine.type';
import { hostForSession } from './host-for-session';
import { hostWarning } from './host-warning';
import { warnSession } from './warn-session';
import { historyTally } from './history-tally';

const localEngine = ({ deps, runtime }: HostRun, session: Session): Promise<HostEngine> =>
  runtime ? Promise.resolve({ runtime }) : pickHostEngine({ source: deps, session });

const hostOnTarget = async (run: HostRun, session: Session) => {
  const { deps, live, signal, history = [] } = run;
  const { server, host: hostTarget } = session.snapshot;
  const picked = hostTarget.kind === 'local' ? await localEngine(run, session) : undefined;
  const target = await hostForSession(deps, session, picked?.runtime);
  const tally = historyTally(deps, session, history);
  const entry: LiveSession = { host: target, log: history.slice(-MAX_LOG_LINES), tally };
  live.set(session.id, entry);
  target.onLog((line) => {
    entry.log.push(line);
    tally.add(line);
    if (entry.log.length > MAX_LOG_LINES) entry.log.shift();
    deps.emit({ type: 'log', sessionId: session.id, line });
  });
  const warning = picked?.warning ?? await hostWarning(deps, session, hostTarget);
  if (warning) warnSession(deps, entry, session.id, warning);
  const sessionDir = deps.files.path(session.id);
  const seedFile = join(sessionDir, `output/${session.output?.zip}`);
  const password = bakesPassword(hostTarget) ? undefined : await roomPasswordOf(deps, session);
  const input = { sessionId: session.id, sessionDir, seedFile, server, password, signal };
  return run.resuming ? target.resume({ ...input, previous: run.resuming.previous }) : target.start(input);
};

const hostSession = (run: HostRun, session: Session) => {
  const { withHostPort } = run.deps;
  if (session.lobbyId || !withHostPort) return hostOnTarget(run, session);
  return withHostPort(session.snapshot.host, (host) => hostOnTarget(run, { ...session, snapshot: { ...session.snapshot, host } }));
};

export { hostSession };
