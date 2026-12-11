/* @layer server @kind config */
import type { JoinReport } from './join.type';

const JOIN_USAGE = 'join <invite link | address and code> <file.yaml | folder> [--apworld file.apworld]... [--name <name>] [--out <folder>] [--trust <sha256>] [--yes]';

const RESUME_TOKENS_FILE = 'resume-tokens.json';

const YAML_FILE = /\.ya?ml$/i;

const KNOWN_HOSTS_FILE = 'known-hosts.json';

const CLIENT_NAME = 'archipelia-server';

const CLIENT_VERSION = '0.1.0';

const INTERRUPTED = 130;

const APWORLD_FLAG = '--apworld';

const TEXT = {
  noTarget: 'Give the lobby as an invite link, or as an address and a code such as K7QM-4XT2.',
  noYaml: 'Give the YAML file of your player, or a folder of them.',
  tooMany: 'Too many arguments. Give the lobby, then one YAML file or folder.',
  noYamlInFolder: 'The folder holds no .yaml or .yml file.',
  noTty: 'The host certificate is not trusted yet and there is no terminal to ask. Check its fingerprint with the host, then run again with --trust <sha256>.',
  pinMismatch: 'The fingerprint given with --trust is not the one the host presents. Nothing was sent.',
  notTrusted: 'The host certificate was not trusted. Nothing was sent.',
  unusedWorld: 'matches no player in your YAML files. Remove it or add the YAML of its game.',
  badName: 'This name is not a safe file name.',
  left: 'You left the lobby.',
  knownHostsBroken: 'is not valid JSON. Fix it or delete it.',
} as const;

const ANSWER_YES = /^y(es)?$/i;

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

export { ANSWER_YES, APWORLD_FLAG, CLIENT_NAME, CLIENT_VERSION, INTERRUPTED, JOIN_USAGE, KNOWN_HOSTS_FILE, LINES, RESUME_TOKENS_FILE, TEXT, YAML_FILE };
