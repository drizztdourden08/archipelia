/* @layer server @kind logic */
import type { CommandContext } from '../../cli.type';
import type { JoinReport } from './join.type';

type Line = (event: JoinReport) => string | undefined;

const LINES: { [Name in JoinReport['event']]: (event: Extract<JoinReport, { event: Name }>) => string | undefined } = {
  certificate: (event) => `The host ${event.host}:${event.port} presents a certificate with SHA-256 fingerprint ${event.sha256}`,
  connected: (event) => `Connected to ${event.lobby} (Archipelago ${event.ap}).`,
  welcome: (event) => (event.admission === 'approved' ? 'You are in the lobby.' : 'Waiting for the host to let you in.'),
  uploaded: (event) => `Sent your ${event.kind} file.`,
  admission: (event) => (event.state === 'approved' ? 'The host let you in.' : 'Waiting for the host to let you in.'),
  slot: (event) => `Player ${event.name}: ${event.state}${event.reason ? `, ${event.reason}` : ''}`,
  phase: (event) => `The lobby is ${event.phase}.`,
  progress: (event) => event.message,
  started: (event) => `The seed is ready (${event.seed}).`,
  file: (event) => (event.refused ? `Not saved ${event.name}: ${event.refused}` : `Received ${event.name} (${event.size} bytes).`),
  room: (event) => `Room address: ${event.address}\n${event.password === null ? 'The room has no password.' : `The room password is ${event.password}.`}`,
  saved: (event) => `Saved ${event.path} for ${event.slot}.`,
};

const createReporter = (context: Pick<CommandContext, 'json' | 'out'>) => (event: JoinReport): void => {
  const render = LINES[event.event] as Line;
  const text = context.json ? JSON.stringify(event) : render(event);
  if (text !== undefined) context.out(text);
};

export { createReporter };
