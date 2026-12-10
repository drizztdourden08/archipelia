/* @layer server @kind config */
import type { FlagSpec } from './cli.type';

const SERVER_COMMAND = 'archipelia-server';

const EXIT = { ok: 0, failed: 1, usage: 2 };

const SERVE_COMMANDS = ['start', 'health'];

const GLOBAL_FLAGS: readonly FlagSpec[] = [
  { name: 'server', value: '<name>', summary: 'act on a saved remote server (see the remote commands) instead of this machine' },
  { name: 'json', summary: 'print the raw result as JSON' },
  { name: 'yes', summary: 'allow overwriting a file' },
  { name: 'user-data', value: '<folder>', inline: true, summary: 'the data folder (else BROCK_DATA_DIR, STATE_DIRECTORY, ./.user-data)' },
  { name: 'config', value: '<file>', inline: true, summary: 'the configuration file (else ARCHIPELIA_CONFIG, <data>/server.toml, /etc/archipelia/server.toml)' },
  { name: 'no-focus', summary: 'start without taking focus' },
  { name: 'muted', summary: 'start without sound' },
];

const SETTINGS_NOTE = [
  'Settings, in the file or the environment: port (ARCHIPELIA_PORT), network (ARCHIPELIA_NETWORK: off, lan,',
  'lan-and-internet), loopback (ARCHIPELIA_LOOPBACK), publicLookup (ARCHIPELIA_PUBLIC_LOOKUP), publicHost',
  '(ARCHIPELIA_PUBLIC_HOST), engine.version (ARCHIPELIA_ENGINE), engine.python (ARCHIPELIA_PYTHON), engine.auto',
  '(ARCHIPELIA_ENGINE_AUTO), tls.key (ARCHIPELIA_TLS_KEY), tls.cert',
  '(ARCHIPELIA_TLS_CERT) and tls.selfSigned (ARCHIPELIA_TLS_SELF_SIGNED).',
];

export { EXIT, GLOBAL_FLAGS, SERVE_COMMANDS, SERVER_COMMAND, SETTINGS_NOTE };
